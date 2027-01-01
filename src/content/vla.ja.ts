// 第5章の日本語版: 1つのアクションチャンク。数値・id・ref・出典 label は vla.ts と同一に保つ。
import type { Source, Stage } from './tick'

export { smolvla } from './vla'

const il: Source = { label: 'so-arm100-il README, ACTLite against single-step cloning', ref: 'so-arm100-il/README.md' }
const vlaReadme: Source = { label: 'so-arm100-vla README, SmolVLA-base timed on CPU', ref: 'so-arm100-vla/README.md' }
const vlaEdge: Source = { label: 'so-arm100-vla README, edge section: 1 camera, three backends interleaved', ref: 'so-arm100-vla/README.md' }
const act: Source = { label: 'Zhao et al. 2023, ACT, Algorithm 2', ref: 'arXiv:2304.13705' }
const lerobotAct: Source = {
  label: 'LeRobot 0.6.1, ACTTemporalEnsembler and ACT config defaults',
  ref: 'lerobot/policies/act/modeling_act.py',
}

export const vla = {
  example:
    '題材: シミュレーション上の SO-ARM100 アームが 20 Hz でキューブを持ち上げます。スクリプト化したエキスパートによる 200 件のデモから行動クローニングで学習したポリシーです。ここに実機由来の数値はありません。',
}

export const steps: Stage[] = [
  {
    id: 'observe',
    title: '観測する',
    what: '制御ステップごとに、ポリシーはカメラ画像 1 枚とアームの関節状態を受け取ります。',
    budget: '20 Hz 制御: 50 ms ごとに 1 ステップ。15 次元の関節状態とレンダリング画像 1 枚。',
    failure: '関節状態だけではキューブの位置が分かりません。状態のみのポリシーの持ち上げ成功率は、200 デモで 0.03 ± 0.01 です。',
    sources: [il],
  },
  {
    id: 'encode',
    title: 'トークンにエンコードする',
    what: '小さな CNN が画像を空間 soft-argmax キーポイントに変換します。キーポイントと関節状態が transformer エンコーダのトークンになります。',
    budget: 'ACTLite: キーポイントトークンと関節状態トークン 1 個、2 層エンコーダ。CVAE を除いた ACT です。',
    failure: '小さな物体は知覚の問題です。幅 18 mm のキューブでは ACTLite の持ち上げ成功率は 0.41 ± 0.03 で、真の姿勢を見ているエキスパートは 0.70 ± 0.05 です。',
    sources: [il],
  },
  {
    id: 'decode',
    title: 'チャンクをデコードする',
    what: 'デコーダは k 個の学習済みクエリに一度に答えます。1 クエリが将来の 1 ステップに対応します。出力は 1 個ではなく k 個の関節目標ベクトルです。',
    budget: 'ACTLite: k = 20、20 Hz で 1 s 分の動作です。LeRobot の ACT のデフォルト: k = 100。',
    failure: 'シングルステップのポリシーは 50 ms ごとに判断し直すので、小さな誤差が積み重なります。エキスパートに対する最悪関節の誤差は、最初の 10 ステップの 0.11–0.29 rad から、ステップ 60–150 には 1.01–3.73 rad まで増えます（3 シーン）。ACTLite の誤差も 0.04–0.18 rad から 0.85–3.07 rad に増えるので、この差だけでは成功率の高さを説明できません。',
    sources: [il, act, lerobotAct],
  },
  {
    id: 'loss',
    title: 'L1 で学習する',
    what: '学習では、予測したチャンク全体を次の k 個のデモの行動と比較し、正規化した行動に L1 を使います。エピソードの終わりを越えた要素はマスクします。',
    budget: 'L1 はデモの行動の中央値にフィットします。つかみ方が 2 通りあるときは、多いほうに寄ります。ACT も L1 で学習します。',
    failure: 'MSE は平均にフィットします。デモが 2 つの有効な角度で把持していると、平均は 3 つ目の角度になり、何も把持できません。',
    sources: [il, act],
  },
  {
    id: 'ensemble',
    title: '重なったチャンクをアンサンブルする',
    what: '時間的アンサンブルではポリシーを毎ステップ実行するので、最大 k 個のチャンクが現在ステップの予測を持ちます。それらを重み wᵢ = exp(−m·i) で平均します。i = 0 が最も古い予測です。',
    budget: 'm = 0.01、元の ACT の研究で使われた値です。古い予測ほどわずかに重く扱われます。',
    failure: 'アンサンブルには制御ステップごとに 1 回の推論が必要です。50 ms より遅いモデルは 20 Hz でアンサンブルできず、各チャンクをオープンループで実行するしかありません。',
    sources: [lerobotAct, act],
  },
  {
    id: 'timing',
    title: '推論をチャンク内に収める',
    what: 'アンサンブルなしでは、アームは 1 チャンクをオープンループで実行し、その後に次のチャンクが必要になります。推論がチャンクの継続時間より長くかかると、アームは止まって待ちます。',
    budget: 'SmolVLA-base: 8 CPU スレッドで 50 ステップのチャンク 1 個あたり 3.16 s（p50、n = 130）。チャンクは 20 Hz で 2.5 s 続きます。',
    failure: '推論と動作を順番に実行すると、アームは 2.5 s の動作ごとに約 3 s 待つことになります。この CPU では、成功率がどうであれリアルタイムコントローラにはなりません。計測した対策（カメラ 1 台、同一プロセス）: PyTorch 1,848 ms、OpenVINO FP32 1,398 ms、INT8 重みの OpenVINO 733 ms（p50、p99 937 ms）。十分な余裕があるのは INT8 だけで、成功率への影響はまだ計測していません。',
    sources: [vlaReadme, vlaEdge],
  },
  {
    id: 'evaluate',
    title: '同じベンチで評価する',
    what: '同じネットワークを同じデモで 2 回学習します。一方は 20 行動を、もう一方は 1 行動を予測します。違うのは、予測する行動の数と、20 行動のほうだけが実行時に重なった予測を平均することです。これを多くの学習シードで繰り返します。',
    budget: '200 デモ、学習シード 16 個、学習ごとに新しい 100 シーン: 20 行動のチャンク（重なった予測を平均）は 0.48（95 % 区間 0.34〜0.61）、1 行動は 0.10（0.07〜0.14）。スクリプト化エキスパートは 0.93 ± 0.02。',
    failure: '平均の裏には 2 つのグループがあります。チャンク方式の 16 回のうち 10 回は 0.63〜0.87 に達し、残りの 6 回は 0.06〜0.32 にとどまります。学習シード 1 個では、どちらの結果も出ます。',
    sources: [il],
  },
]

export const scaling = {
  rows: [
    { demos: 10, image: [0.01, 0.01], act: [0.06, 0.05] },
    { demos: 25, image: [0.03, 0.01], act: [0.17, 0.15] },
    { demos: 50, image: [0.02, 0.03], act: [0.22, 0.23] },
    { demos: 100, image: [0.04, 0.02], act: [0.33, 0.26] },
    { demos: 200, image: [0.05, 0.06], act: [0.38, 0.24] },
  ] as { demos: number; image: [number, number]; act: [number, number] }[],
  protocol:
    '持ち上げ成功率、20 エポック、学習シードごとに評価 50 エピソード。± は学習シード間の標準偏差です（シングルステップ 3 個、チャンク方式 6 個）。チャンク方式は新しいシーンで、シングルステップはデモと同じシーンで採点しています。ネットワークも異なります。',
  caveat:
    'シングルステップのポリシーの検証 L1 は、10 デモから 200 デモで 5 分の 1 に下がりました（0.181 から 0.036）。それでも成功率は 0.01〜0.05 のままでした。チャンク方式の平均はデモ数を増やすたびに上がりますが、その差はばらつきより小さいです。2026-12-31 までこの図は、チャンク方式をデモと同じシーンで採点した値（200 デモで 0.51）を示していました。',
  sources: [il],
}
