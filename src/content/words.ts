// Plain explanations of the terms the chapters use, for a reader who meets them for the first time.
// One dictionary, so a term reads the same in every chapter; WORDS_OF lists the terms each chapter shows.
type Entry = { en: [term: string, meaning: string]; ja: [term: string, meaning: string] }

export const WORDS = {
  policy: {
    en: ['Policy', 'the trained network that decides what the robot does next, from what it senses now.'],
    ja: ['ポリシー (方策)', '今のセンサー情報から、ロボットの次の動きを決める学習済みのネットワーク。'],
  },
  observation: {
    en: ['Observation', 'the list of numbers the policy gets as its input.'],
    ja: ['観測', 'ポリシーに入力される数値の並び。'],
  },
  proprioceptive: {
    en: ['Proprioceptive', 'measured inside the robot itself: joint angles, joint speeds, body tilt. No camera.'],
    ja: ['固有受容', 'ロボット自身の内側で測る値。関節の角度と速度、胴体の傾きなど。カメラは含みません。'],
  },
  mlp: {
    en: ['MLP', 'multilayer perceptron: the simplest kind of neural network, a few layers of numbers one after the other.'],
    ja: ['MLP', '多層パーセプトロン。層をいくつか重ねただけの、最も単純なニューラルネットワーク。'],
  },
  residual: {
    en: ['Residual', 'here: a small correction added to a fixed standing pose, instead of a full joint angle.'],
    ja: ['残差', 'ここでは、関節角度そのものではなく、決まった立ち姿勢に足す小さな補正。'],
  },
  percentile: {
    en: ['p50, p99', 'half of the calls take p50 or less, 99 of 100 take p99 or less. p99 shows the slow cases.'],
    ja: ['p50、p99', '呼び出しの半分は p50 以下、100 回のうち 99 回は p99 以下の時間で終わります。p99 は遅い場合を表します。'],
  },
  onnx: {
    en: ['ONNX, TensorRT', 'ONNX is a file format for trained networks, and ONNX Runtime runs such files. TensorRT is NVIDIA’s tool that builds a faster version for one GPU.'],
    ja: ['ONNX、TensorRT', 'ONNX は学習済みネットワークのファイル形式で、ONNX Runtime がそのファイルを実行します。TensorRT は、特定の GPU 向けに速い版を作る NVIDIA のツールです。'],
  },
  precision: {
    en: ['FP32, FP16, INT8', 'how each number in the network is stored: 32 bits, 16 bits or 8 bits. Fewer bits run faster and are less exact.'],
    ja: ['FP32、FP16、INT8', 'ネットワークの数値を何ビットで持つか (32、16、8 ビット)。ビットが少ないほど速く、値は粗くなります。'],
  },
  pd: {
    en: ['PD loop', 'the motor controller: torque grows with the distance to the target angle and shrinks with the joint speed.'],
    ja: ['PD ループ', 'モータの制御。目標角度から遠いほどトルクを強め、関節の速度が高いほど弱めます。'],
  },
  latency: {
    en: ['Action latency', 'the delay between the decision and the moment the motors get it.'],
    ja: ['行動レイテンシ', '判断してからモータに届くまでの遅れ。'],
  },
  nominal: {
    en: ['Nominal physics', 'the simulator with its standard values, nothing varied.'],
    ja: ['ノミナル物理', '標準の値のままで、何も変えていないシミュレーション。'],
  },
  dr: {
    en: ['Domain randomization (DR)', 'training with the physics changed at random in each episode (mass, friction, delay), so the policy does not rely on one exact value.'],
    ja: ['ドメインランダマイゼーション (DR)', '質量、摩擦、遅延などの物理をエピソードごとにランダムに変えて学習すること。ポリシーが 1 つの値に頼らないようにします。'],
  },
  seed: {
    en: ['Seed', 'the start value of the random numbers. Another training seed gives another trained policy.'],
    ja: ['シード', '乱数の出発点。学習シードを変えると、別のポリシーができます。'],
  },
  reward: {
    en: ['Reward, return', 'the reward is the score of one step; the return is the sum over an episode.'],
    ja: ['報酬、リターン', '報酬は 1 ステップの点数、リターンは 1 エピソードの合計。'],
  },
  transition: {
    en: ['Rollout, transition', 'a rollout is a stretch of recorded steps. A transition is one of them: what the robot saw, did and got.'],
    ja: ['ロールアウト、遷移', 'ロールアウトは記録したひと続きのステップ。遷移はその 1 ステップで、何を見て、何をして、何を得たかです。'],
  },
  value: {
    en: ['Value', 'the network’s estimate of the reward still to come from here. γ sets how much later rewards count.'],
    ja: ['価値', 'この先に得られる報酬をネットワークが見積もった値。γ は、後の報酬をどれだけ重く数えるかを決めます。'],
  },
  advantage: {
    en: ['Advantage, GAE', 'how much better an action turned out than the value estimate. GAE is a way to compute it over many steps; λ sets how many.'],
    ja: ['アドバンテージ、GAE', '行動の結果が価値の見積もりよりどれだけ良かったか。GAE は多くのステップを使う計算方法で、λ がその長さを決めます。'],
  },
  minibatch: {
    en: ['Minibatch, epoch', 'a minibatch is a small part of the data, used for one training step. An epoch is one pass over all the data.'],
    ja: ['ミニバッチ、エポック', 'ミニバッチは 1 回の学習ステップに使うデータの一部。エポックは全データを 1 回使い切ることです。'],
  },
  gradient: {
    en: ['Gradient', 'the direction in which to change the network’s numbers to lower the loss. Gradient 0 means no change.'],
    ja: ['勾配', '損失を下げるにはネットワークの数値をどちらに変えればよいか。勾配 0 なら変化しません。'],
  },
  clip: {
    en: ['Clip', 'cut a value off at a limit. The clip fraction is the share of samples that went past it.'],
    ja: ['クリップ', '値を上限と下限で切ること。クリップ率は、その範囲を越えたサンプルの割合です。'],
  },
  kl: {
    en: ['KL', 'a number for how different the new policy is from the old one; 0 means the same.'],
    ja: ['KL', '新しいポリシーが古いポリシーとどれだけ違うかを表す数。0 なら同じです。'],
  },
  sigma: {
    en: ['Policy σ, entropy', 'how widely the policy tries actions around its best guess. Entropy measures the same spread; an entropy bonus rewards it.'],
    ja: ['ポリシーの σ、エントロピー', '最善と思う行動のまわりを、どれだけ広く試すか。エントロピーも同じ広がりの尺度で、エントロピーボーナスは広がりに報酬を与えます。'],
  },
  topic: {
    en: ['Topic, publisher, subscription', 'a topic is a named channel. A publisher sends messages into it, a subscription receives them.'],
    ja: ['トピック、パブリッシャ、サブスクリプション', 'トピックは名前の付いた通信路。パブリッシャが送り、サブスクリプションが受け取ります。'],
  },
  dds: {
    en: ['DDS, RTPS', 'DDS is the messaging system under ROS 2, also called the middleware. RTPS is the format it uses on the network.'],
    ja: ['DDS、RTPS', 'DDS は ROS 2 の下で動く通信の仕組みで、ミドルウェアとも呼びます。RTPS はネットワーク上で使う形式です。'],
  },
  qos: {
    en: ['QoS', 'quality of service: the delivery rules each side sets for a topic.'],
    ja: ['QoS', 'サービス品質。トピックの届け方について、それぞれの側が決めるルールです。'],
  },
  sample: {
    en: ['Sample', 'one message, as DDS calls it.'],
    ja: ['サンプル', 'DDS での呼び方で、1 つのメッセージのこと。'],
  },
  reliability: {
    en: ['Reliable, best effort', 'reliable sends a lost message again; best effort sends once and moves on.'],
    ja: ['reliable、best effort', 'reliable は失われたメッセージを再送し、best effort は一度送るだけです。'],
  },
  durability: {
    en: ['Volatile, transient local', 'volatile: only new messages arrive. Transient local: the publisher keeps the last ones for a subscription that starts later.'],
    ja: ['volatile、transient local', 'volatile では新しいメッセージだけが届きます。transient local では、後から始まるサブスクリプションのためにパブリッシャが直近のものを保管します。'],
  },
  keepLast: {
    en: ['Keep last, depth', 'the queue keeps only the newest messages; depth says how many.'],
    ja: ['keep last、depth', 'キューに新しいものだけを残す設定。depth が残す数です。'],
  },
  liveliness: {
    en: ['Liveliness, lease duration', 'a sign that the publisher is still running, and how long it may stay silent before it counts as gone.'],
    ja: ['ライブネス、リース期間', 'パブリッシャがまだ動いているという合図と、合図がなくても「いなくなった」とみなさない時間。'],
  },
  callback: {
    en: ['Callback, executor', 'a callback is your function that runs when a message arrives. The executor is the loop that calls it.'],
    ja: ['コールバック、エグゼキュータ', 'コールバックはメッセージが届いたときに動く自分の関数。エグゼキュータはそれを呼び出すループです。'],
  },
  simToReal: {
    en: ['Sim-to-real gap', 'how much a policy trained in simulation loses on the real robot.'],
    ja: ['sim-to-real ギャップ', 'シミュレーションで学習したポリシーが、実機でどれだけ性能を失うか。'],
  },
  heldOut: {
    en: ['Held-out', 'kept away from training and used only for the test. A cell is one such test setting.'],
    ja: ['ホールドアウト', '学習に使わず、テストのためだけに取っておくこと。セルは、そのテスト条件 1 つを指します。'],
  },
  armature: {
    en: ['Armature, friction loss', 'armature is the extra inertia of the spinning motor and gears. Friction loss is the torque needed before the joint moves at all.'],
    ja: ['アーマチュア、摩擦損失', 'アーマチュアは、回るモータとギアによる追加の慣性。摩擦損失は、関節が動き出すまでに必要なトルクです。'],
  },
  backlash: {
    en: ['Backlash', 'the free play between gear teeth: the motor turns a little before the joint follows.'],
    ja: ['バックラッシュ', 'ギアの歯のすき間。モータが少し回ってから関節が動き始めます。'],
  },
  confound: {
    en: ['Confound', 'a second thing that changed at the same time, so you cannot tell which one caused the result.'],
    ja: ['交絡', '同時に変わったもう 1 つの要因。どちらが結果の原因か分からなくなります。'],
  },
  interval: {
    en: ['95 % interval', 'the range the true value plausibly lies in. If a difference’s interval contains zero, no effect is shown.'],
    ja: ['95 % 区間', '真の値がありそうな範囲。差の区間がゼロを含むなら、効果は示されていません。'],
  },
  vla: {
    en: ['VLA', 'vision-language-action model: a large network that takes camera images and a text instruction and returns robot actions.'],
    ja: ['VLA', '視覚・言語・行動モデル。カメラ画像と言葉の指示を受け取り、ロボットの行動を出す大きなネットワーク。'],
  },
  chunk: {
    en: ['Action chunk', 'the actions for many coming steps, predicted in one go.'],
    ja: ['行動チャンク', 'この先の多くのステップの行動を、一度にまとめて予測したもの。'],
  },
  act: {
    en: ['ACT, ACTLite', 'ACT is a published method that predicts action chunks. ACTLite is the small version used here, without the CVAE, a part that models different styles of doing the task.'],
    ja: ['ACT、ACTLite', 'ACT は行動チャンクを予測する公開された手法。ACTLite はここで使う小さな版で、動作の流儀の違いを表す部分 (CVAE) を省いています。'],
  },
  demonstration: {
    en: ['Demonstration, expert', 'a recorded run of the task done right. The expert here is a script that knows where the cube is.'],
    ja: ['デモ、エキスパート', 'タスクを正しく行った記録。ここでのエキスパートは、キューブの位置を知っているスクリプトです。'],
  },
  token: {
    en: ['Token, transformer', 'a transformer is a network that compares all its inputs with each other. A token is one of those inputs, a short list of numbers.'],
    ja: ['トークン、transformer', 'transformer は入力どうしをすべて見比べるネットワーク。トークンはその入力 1 つで、短い数値の並びです。'],
  },
  softArgmax: {
    en: ['Soft-argmax keypoint', 'an image position the network picks out: the average position, weighted by how strongly each pixel responds.'],
    ja: ['soft-argmax キーポイント', 'ネットワークが画像から選ぶ位置。各画素の反応の強さで重みを付けた平均の位置です。'],
  },
  l1: {
    en: ['L1, MSE', 'two ways to score an error: L1 is its size, MSE its square, so MSE punishes large errors more.'],
    ja: ['L1、MSE', '誤差の数え方。L1 は誤差の大きさ、MSE は誤差の 2 乗なので、MSE は大きな誤差をより重く見ます。'],
  },
  ensemble: {
    en: ['Temporal ensembling', 'average what several overlapping chunks say about the same moment.'],
    ja: ['時間的アンサンブル', '重なり合う複数のチャンクが同じ時点について出した予測を平均すること。'],
  },
  openLoop: {
    en: ['Open loop', 'act without looking again until the motion is done.'],
    ja: ['オープンループ', '動作が終わるまで、見直さずに動くこと。'],
  },
  sysid: {
    en: ['System identification', 'finding the simulator’s values (gain, friction and so on) from recordings of the real machine.'],
    ja: ['システム同定', '実機の記録から、シミュレーションの値 (ゲインや摩擦など) を求めること。'],
  },
  servo: {
    en: ['Servo, gain', 'a servo is a motor with its own controller that holds a commanded angle. The gain is how hard it pulls per degree of error.'],
    ja: ['サーボ、ゲイン', 'サーボは、指令された角度を保つ制御器を内蔵したモータ。ゲインは、誤差 1 度あたりどれだけ強く引くかです。'],
  },
  leader: {
    en: ['Leader, follower', 'a person moves the leader arm by hand; the follower arm copies it. This is teleoperation.'],
    ja: ['リーダー、フォロワー', '人がリーダーアームを手で動かし、フォロワーアームがそれをまねます。これがテレオペレーションです。'],
  },
  offset: {
    en: ['Zero offset', 'the angle between the real arm’s zero and the model’s zero.'],
    ja: ['ゼロ点のオフセット', '実機のゼロ点とモデルのゼロ点の間の角度。'],
  },
  damping: {
    en: ['Damping', 'a force against the motion that grows with speed. The damping ratio sets whether the servo swings past its target.'],
    ja: ['減衰', '速さとともに強くなる、動きに逆らう力。減衰比は、サーボが目標を行き過ぎて揺れるかどうかを決めます。'],
  },
} satisfies Record<string, Entry>

export type WordId = keyof typeof WORDS

export const WORDS_OF: Record<string, WordId[]> = {
  tick: ['policy', 'observation', 'proprioceptive', 'mlp', 'residual', 'percentile', 'onnx', 'precision', 'qos', 'pd', 'latency', 'nominal', 'dr'],
  ppo: ['policy', 'reward', 'transition', 'value', 'advantage', 'minibatch', 'gradient', 'clip', 'kl', 'sigma', 'seed'],
  dds: ['topic', 'dds', 'qos', 'sample', 'reliability', 'durability', 'keepLast', 'liveliness', 'callback'],
  sim2real: ['policy', 'simToReal', 'nominal', 'dr', 'heldOut', 'latency', 'armature', 'backlash', 'seed', 'reward', 'confound', 'interval'],
  vla: ['vla', 'policy', 'chunk', 'act', 'demonstration', 'token', 'softArgmax', 'l1', 'ensemble', 'openLoop', 'percentile', 'precision', 'seed', 'interval'],
  sysid: ['sysid', 'servo', 'leader', 'offset', 'damping', 'armature', 'heldOut', 'policy', 'nominal', 'dr', 'latency', 'percentile'],
}
