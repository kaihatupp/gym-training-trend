// 曜日ごとの「いつものメニュー」テンプレート定義
// day: 0=日, 1=月, 2=火, ... 6=土 (Date.getDay())
//
// 有酸素運動の距離・時間・傾斜有無はプロフィール画面の「有酸素運動」設定値を使う。
// ここでは曜日ごとの「デフォルト」だけを決める。画面上ではいつでも自由に上書きできる
// (例: 有酸素運動のタイプ切替・「実施した」チェック、ストレッチの「実施した」チェック)。
// showStretch は「ストレッチを表示するか」ではなく「『実施した』チェックをデフォルトで
// ONにするか」の意味(ストレッチ欄自体は全曜日で表示する)。
// cardioDone も同様に、有酸素運動の「実施した」チェックをデフォルトでONにするか。
// 日曜日はジムを休む日がデフォルト(有酸素運動OFF・筋トレのチェックなし)。行く日は通常どおり入力できる。

const TEMPLATES = {
  monday: {
    cardioType: "walk",
    cardioDone: true,
    showStrength: false,
    showStretch: true,
    stretchDurationMin: 40,
  },
  sunday: {
    cardioType: "run",
    cardioDone: false,
    showStrength: false,
    showStretch: false,
    stretchDurationMin: 40,
  },
  default: {
    cardioType: "run",
    cardioDone: true,
    showStrength: true,
    showStretch: false,
    stretchDurationMin: 40,
  },
};

function getTemplateForDate(dateStr) {
  const day = new Date(`${dateStr}T00:00:00`).getDay();
  if (day === 1) return TEMPLATES.monday;
  if (day === 0) return TEMPLATES.sunday;
  return TEMPLATES.default;
}
