---
marp: true
theme: "A4-Elementary"
footer: '**Code of Genius Jr.**'
paginate: true
transition: fade
size: A4
style: 'div.mermaid { all: unset; text-align:center;} @import url(https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css); @import url(https://use.fontawesome.com/releases/v5.6.1/css/all.css)'
---
# <small>サーティファイ<ruby>情報<rt>じょうほう</rt></ruby><ruby>処理<rt>しょり</rt></ruby><ruby>能力<rt>のうりょく</rt></ruby><ruby>認定<rt>にんてい</rt></ruby><ruby>委員会<rt>いいんかい</rt></ruby></small>ジュニア・プログラミング<ruby>検定<rt>けんてい</rt></ruby>～Scratch<ruby>部門<rt>ぶもん</rt></ruby>～Ver.3.0 Bronze サンプル<ruby>問題<rt>もんだい</rt></ruby>
<div class="exam-introduction">
お<ruby>手<rt>て</rt></ruby><ruby>本<rt>ほん</rt></ruby>ムービーをみて、<ruby>解<rt>かい</rt></ruby><ruby>答<rt>とう</rt></ruby>ファイルに『<ruby>犬<rt>いぬ</rt></ruby>のマラソンゲーム』プログラムを作ってみよう!さらに、<ruby>自由<rt>じゆう</rt></ruby>にスプライトやコードを<ruby>追加<rt>ついか</rt></ruby>して、その<ruby>動作<rt>どうさ</rt></ruby>を<ruby>説明<rt>せつめい</rt></ruby>してみよう!

《プログラムテーマ:<ruby>矢印<rt>やじるし</rt></ruby>キーの<ruby>操作<rt>そうさ</rt></ruby>で<ruby>犬<rt>いぬ</rt></ruby>がグラウンドを 5 <ruby>周<rt>しゅう</rt></ruby>走ってゴールする》
</div>
<div class="exam-point">

・お<ruby>手<rt>て</rt></ruby><ruby>本<rt>ほん</rt></ruby>ムービー、<ruby>解<rt>かい</rt></ruby><ruby>答<rt>とう</rt></ruby>ファイルは「B_S_3_<ruby>素<rt>そ</rt></ruby><ruby>材<rt>ざい</rt></ruby>」フォルダーの中にあるよ。

・お<ruby>手<rt>て</rt></ruby><ruby>本<rt>ほん</rt></ruby>ムービーは、Windows Media PlayerやQuickTimeなどの<ruby>動画<rt>どうが</rt></ruby>プレイヤーでみてね。

・<ruby>解<rt>かい</rt></ruby><ruby>答<rt>とう</rt></ruby>ファイルにあらかじめブロックやコードが作られている<ruby>場合<rt>ばあい</rt></ruby>があるよ。<ruby>問題<rt>もんだい</rt></ruby>の<ruby>指示<rt>しじ</rt></ruby>にあわせて使ってね。

・<ruby>問題<rt>もんだい</rt></ruby>に<ruby>書<rt>か</rt></ruby>いてある「<ruby>使<rt>つか</rt></ruby>うブロック」を<ruby>使<rt>つか</rt></ruby>うとプログラムが<ruby>作<rt>つく</rt></ruby>りやすいよ(<ruby>設定<rt>せってい</rt></ruby><ruby>値<rt>ち</rt></ruby>は<ruby>問題<rt>もんだい</rt></ruby>にあわせて<ruby>変<rt>か</rt></ruby>えてね)。

**※<ruby>試験<rt>しけん</rt></ruby><ruby>問題<rt>もんだい</rt></ruby>に<ruby>関<rt>かん</rt></ruby>するデータを Scratch の Web サイトで<ruby>共<rt>きょう</rt></ruby><ruby>有<rt>ゆう</rt></ruby>することを<ruby>禁止<rt>きんし</rt></ruby>します。**
</div>

## 1.<ruby>解<rt>かい</rt></ruby><ruby>答<rt>とう</rt></ruby>ファイルを<ruby>開<rt>ひら</rt></ruby>いて、<ruby>下<rt>した</rt></ruby>に<ruby>書<rt>か</rt></ruby>かれた<ruby>動作<rt>どうさ</rt></ruby>にあうように Scratch プログラムを<ruby>作<rt>つく</rt></ruby>ってみよう!

### (1)【<ruby>舞台<rt>ぶたい</rt></ruby>】の<ruby>動作<rt>どうさ</rt></ruby>を<ruby>作<rt>つく</rt></ruby>ってみよう。

1. <ruby>旗<rt>はた</rt></ruby>はたがクリックされたときの<ruby>動作<rt>どうさ</rt></ruby>(はじめの<ruby>設定<rt>せってい</rt></ruby>)。
a、b の<ruby>順<rt>じゅん</rt></ruby>に<ruby>動作<rt>どうさ</rt></ruby>する。
  - a.<ruby>音<rt>おん</rt></ruby><ruby>量<rt>りょう</rt></ruby>が「50」%になる。
  - b.ずっと、<ruby>繰<rt>く</rt></ruby>り<ruby>返<rt>かえ</rt></ruby>し、<ruby>音<rt>おと</rt></ruby>「BGM」が<ruby>鳴<rt>な</rt></ruby>り<ruby>続<rt>つづ</rt></ruby>ける(<ruby>音<rt>おと</rt></ruby>が<ruby>鳴<rt>な</rt></ruby>り<ruby>終<rt>お</rt></ruby>わる<ruby>前<rt>まえ</rt></ruby>に<ruby>次<rt>つぎ</rt></ruby>の<ruby>音<rt>おと</rt></ruby>は<ruby>鳴<rt>な</rt></ruby>らさない)。

### (2)【<ruby>犬<rt>いぬ</rt></ruby>】の<ruby>動作<rt>どうさ</rt></ruby>を<ruby>作<rt>つく</rt></ruby>ってみよう。

<div class="flex sb">
<div>

1. <ruby>旗<rt>はた</rt></ruby>がクリックされたときの<ruby>動作<rt>どうさ</rt></ruby>(はじめの<ruby>設定<rt>せってい</rt></ruby>)。
- <ruby>変<rt>へん</rt></ruby><ruby>数<rt>すう</rt></ruby>「<ruby>周<rt>しゅう</rt></ruby>」が「0」になる。
- <ruby>変<rt>へん</rt></ruby><ruby>数<rt>すう</rt></ruby>「チェックポイント」が「0」になる。
- <ruby>変<rt>へん</rt></ruby><ruby>数<rt>すう</rt></ruby>「<ruby>移<rt>い</rt></ruby><ruby>動<rt>どう</rt></ruby><ruby>量<rt>りょう</rt></ruby>」が「5」になる。
- <ruby>大<rt>おお</rt></ruby>きさが「30」%になる。
- X<ruby>座<rt>ざ</rt></ruby><ruby>標<rt>ひょう</rt></ruby>が「-50」、Y<ruby>座<rt>ざ</rt></ruby><ruby>標<rt>ひょう</rt></ruby>が「-110」になる。
- <ruby>向<rt>む</rt></ruby>きが「90」<ruby>度<rt>ど</rt></ruby>になる。
- <ruby>回<rt>かい</rt></ruby><ruby>転<rt>てん</rt></ruby><ruby>方法<rt>ほうほう</rt></ruby>が「<ruby>左右<rt>さゆう</rt></ruby>のみ」になる。


</div><div>

![w:250px](img/sample.png)

</div>
</div>

![w:300px](img/sample2.png)


<div class="flex sb">
<div>

2. 1のあとの動作（マラソンゲームの始まり）
「スタート」と２秒言う。
</div><div>

![w:250px](img/sample.png)

</div>
</div>

aaaa ^{[1]}$


