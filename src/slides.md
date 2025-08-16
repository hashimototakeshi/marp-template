---
marp: true
theme: lecture-slide
footer: 'Technology for World Peace No.1 Solutions Inc. Edtech Dep.'
paginate: true
transition: fade
style: 'div.mermaid { all: unset; text-align:center;} @import url(https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css); @import url(https://use.fontawesome.com/releases/v5.6.1/css/all.css);'
---
<!--
_class: title
-->
## Marp Extentionを活用した
# Marpスライド制作方法 <i class="fa fa-users"></i>
<br><br>

![width:250px](/img/common/no1solutions_Zoho用.png) 

教育事業部{.hoge}

橋 本　　雄{.text-lg .fill-sky-400/25}

---
# 通常利用・表示方法

これを利用するにはVSCodeのextensionではなくて、marp-cliのインストールが必要です
```
$ yarn add @marp-team/marp-cli  markdown-it-attrs markdown-it-container markdown-it-mark markdown-it-textual-uml
$ yarn run dev
```


markdownの先頭に以下を配置する
```
---
marp: true
theme: lecture-slide
footer: '***Technology for World Peace*** No.1 Solutions Inc. Edtech Dep.'
paginate: true
transition: fade
style: 'div.mermaid { all: unset; text-align:center;} 
@import url(https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css); 
@import url(https://use.fontawesome.com/releases/v5.6.1/css/all.css)'
---
```
> styleのところは、便宜上改行しておりますが、１行で記載して下さい
> 上記で、fontawesomeが使えます
---

## 背景は個別ページで指定します
# タイトルページ
<!--
_class: title
-->
`
```
<!--
_class: title
-->
```

---
# 目次ページ

<!--
_class: toc
-->

```
<!-- _class: toc -->
```

1. AIの歴史
1. AIの現在
1. 2027年のAI予測
1. 企業で使われるAIとは
1. 学校でのAI活用
1. 大学での利用状況
1. ロボットへの応用
1. 自動運転技術
1. 戦争への加速の懸念
1. 倫理的視点から
1. 米国・中国での現状
1. 歴史は繰り返す
1. ここは表示されない

---
# 通常ページ

## 今日は良い天気です(h2)
## **本日の天気**今日は良い天気です(h2)
### そういうときもある(h3)
#### 本当のワタシはこんなにすごい(h4)
##### そろそろ力を出そうか(h5)
###### そうですね(h6)


---
<!--
_class: subtitle
-->

![bg opacity:0.3 ](../img/common/step1.png)
# サブタイトル
```
<!--
_class: subtitle
-->
```

---
<!-- _class: bigtitle -->

# ビッグタイトル
## あんまり変わらない？？？？？
中央寄せですね。
`<!-- _class: bigtitle -->`

---
<!-- _class: noimage -->

# 背景を無くしたいときはこれ

`<!-- _class: noimage -->`

---
# 終了ページ
## ご連絡ください
ありがとうございました
<!--
_class: fin
-->

`<!-- _class: fin -->`


---
# 引用すると信憑性が増す

明日晴れる可能性は37%です。$^{[1]}$
昨日晴れていた可能性は24%です。$^{[2]}$
あれれうまくいかない？$^{[3]}$。

段落の最後で引用番号を入れたい場合は、句点を入れるなどします。
なお、上記の$^{[1]}$は、以下のように記載します
```
$^{[1]}$
> [1] 文章.....
```

> [1] 0-100の数値から乱数計算で算出1981年
> [2] 0-100の数値から乱数計算で算出1981年

---
# ルビふり

通常
<ruby>
  漢<rt>かん</rt>字<rt>じ</rt>
</ruby>

は、「かんじ」とよみます。ルビがあると読みやすいですね。

```html
<ruby>
  漢<rt>かん</rt>字<rt>じ</rt>
</ruby>
```

---
<!-- _class: photo-caption is-light -->
![bg](../img/common/step1.png)

:::_ {.caption}

# photo-caption is-light としたときはこうなります
説明文はこうなる
この写真の説明です

:::
---
<!-- _class: photo-caption is-dark -->
![bg](../img/common/step1.png)

:::_ {.caption}

# photo-caption is-dark としたときはこうなります
説明文はこうなる
この写真の説明です

:::

---
<!-- _class: cards is-light -->
# 展開するクラス

::::_ {.card-grid}
:::_ {.card}
![class=thumb](../img/common/step1.png)
#### タイトルA
説明テキストが入ります。2〜3行を想定。
:::

:::_ {.card}
![class=thumb](../img/common/step1.png)
#### タイトルB
説明テキストが入ります。2〜3行を想定。
:::

:::_ {.card}
![class=thumb](../img/common/step1.png)
#### タイトルC
説明テキストが入ります。2〜3行を想定。
:::
:::_ {.card}
![class=thumb](../img/common/step1.png)
#### タイトルC
説明テキストが入ります。2〜3行を想定。
:::
::::


---
<!-- _class: bigtitle -->

# Marp拡張版
## vscodeではなくコマンドでmarp-itを起動させます

---
# 起動方法

予め準備した、engine.mjsを渡して起動します。
ファイルが更新されるたび、自動的に更新されます。
yarn run dev

```
$ marp -w --html --server . --theme theme/lecture-slide.css --engine engine.mjs
```

https://zenn.dev/ykicchan/articles/c30efd827337c3

HTMLに出力するには

```
marp src/slides.md --html -o dist/slides.html --theme theme/lecture-slide.css --engine engine.mjs
```



---
# 拡張

各段落の後ろに{.hoo}をつけるとそのクラス名を持つ段落になる{.hoovar}

---
# 次のページ

:::_ {.wererwrew}
これは==どう？=={.hoo}
これは{.hahaha}
:::

```
:::_ {.wererwrew}
これは==どう？=={.hoo}
これは{.hahaha}
:::
```
と記載すると
```html
<div class="wererwrew _">
  <p class="hahaha">
    これは
    <mark class="hoo">どう？</mark> 
    これは
  </p>
</div>
```

---
# コードのファイル名を指定できる
data-name属性をつけます

```tsx {data-name=component.tsx}
interface P {
  value: string;
  onSubmit: (v: string) => void;
}
```
---

---
# フォントサイズ

今日はとても気持ちの良い天気ですね。{.text-xs}

今日はとても気持ちの良い天気ですね。{.text-sm}

今日はとても気持ちの良い天気ですね。{.text-base}

今日はとても気持ちの良い天気ですね。{.text-lg}

今日はとても気持ちの良い天気ですね。{.text-xl}

今日はとても気持ちの良い天気ですね。{.text-2xl}

今日はとても気持ちの良い天気ですね。{.text-3xl}

今日はとても気持ちの良い天気ですね。{.text-4xl}

今日はとても気持ちの良い天気ですね。{.text-5xl}

---
# fit

:::_ {.fit}
えっと狭っ！！！ `:::_ {.fit}`
:::

:::col
長い文章があったとします。そういうときにどうなるのかを試してみます。長い文章があったとします。そういうときにどうなるのかを試してみます。
長い文章があったとします。そういうときにどうなるのかを試してみます。長い文章があったとします。そういうときにどうなるのかを試してみます。

aaaa `:::col`で3つの段落を囲むとこうなる

長い文章があったとします。そういうときにどうなるのかを試してみます。長い文章があったとします。そういうときにどうなるのかを試してみます。
長い文章があったとします。そういうときにどうなるのかを試してみます。長い文章があったとします。そういうときにどうなるのかを試してみます。

:::

---
# 成長する

:::_ {.step-container}

Level1{.step}

Level2{.step}

Level3{.step}

Level4{.step}

:::


段落を`:::_ {.step-container}`で囲み、1つ1つを`{.step}`で囲むとこうなります。

つまりこんなことも可能です。

:::col {.step-container}

今日は暑くなく寒くもなく、雨も降らず、何もかも全てが満たされた良い天気でした。だからといって心も楽しくなるかというと、そんなことはないです{.step}

明日は良い天気になります{.step}
:::



---
# alerts

:::_ {.alert .alert-info}
### 合格です
ほんとですね `:::_ {.alert .alert-info}`
:::

:::_ {.alert .alert-success}
### これで大丈夫
どうしよう！`:::_ {.alert .alert-success}`
:::

:::_ {.alert .alert-warning}
### 注意しましょう!
あら大変です！`:::_ {.alert .alert-warning}`
:::

:::_ {.alert .alert-danger}
#### Point!
そうですね `:::_ {.alert .alert-error}`
:::

:::_ {.alert}
例えば、こうすると `:::_ {.alert}`
:::
