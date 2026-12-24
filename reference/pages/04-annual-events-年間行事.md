# /年間行事/ (Annual events)

Captured from the live site on 2026-12-18 (logged out, built-in browser, 1024px wide viewport).

- URL: https://suginokoschool.com/年間行事/
- Encoded: https://suginokoschool.com/%E5%B9%B4%E9%96%93%E8%A1%8C%E4%BA%8B/
- Title: 年間行事 – すぎのこスクール
- og:image: https://suginokoschool.com/wp-content/uploads/2026/06/image_123927839.jpg
- Shortlink: https://wp.me/Phf7vG-2T
- Body classes: page-template-default page-id-179
- Page height @1024px: 9589px
- No anchor IDs in content.

## Structure

Cover banner → intro paragraph → 12 repeating month blocks, September → August → 「その他の行事」 section → full-width band.

Each month block =
1. Month banner image (`wp-block-image size-full`, 800x167 rendered)
2. H3 with event names (computed color rgb(49, 94, 111) = #315e6f)
3. Paragraph description
4. Gallery: `wp-block-gallery alignwide has-nested-images columns-4 is-cropped`, 4 square-cropped images (217x217 @1024, `aspect-ratio:1`), each linked to the full-size file and opened in the **Jetpack Carousel** lightbox (black background). Must be replaced with a lightweight lightbox.

Custom CSS for `.ng-row / .ng-grid / .ng-lb-overlay …` exists site-wide (see `../site-wide.md`) but **is not used** on this page anymore — it looks like a leftover from an earlier layout.

Each gallery image is also a public **attachment page** on WordPress, e.g. https://suginokoschool.com/image_123927839/ — these URLs exist live and will 404 after migration (decide: redirect to /年間行事/ or let them 404).

## Month blocks (document order)

Prefix `U/` = https://suginokoschool.com/wp-content/uploads/

| # | Month banner | H3 (events) | Gallery images (4) |
|---|---|---|---|
| 1 | U/2026/07/9e69c88e9808fe9818e.png (Sept) | ●入園・進級 ●オープンハウス | U/2026/06/image_123927839.jpg, U/2026/07/20250924_111442-fotor-20260702191916.jpg, U/2026/07/20250923_1124400-fotor-20260702192117.jpg, U/2026/06/20250923_122702.jpg |
| 2 | U/2026/07/oct.png | ●十五夜 ●ハロウィン | U/2026/06/halloween_event.jpg, U/2026/06/img_4229-1.jpg, U/2026/07/img_3770-1.jpg, U/2026/05/img_5096.jpg |
| 3 | U/2026/07/3.png | ●七五三 ●感謝祭 ●ストーンスープ | U/2026/06/img_3135-1.jpg, U/2026/06/img_0556.jpg, U/2026/07/e5908de7a7b0e69caae8a8ade5ae9ae381aee38387e382b6e382a4e383b3.jpg (クッキング), U/2026/06/img_2080.jpg |
| 4 | U/2026/07/4.png | ●クリスマス ●大掃除 | U/2026/06/december_christmas1.jpg (alt december_christmas1), U/2026/06/december_christmas2.jpg (alt december_christmas2), U/2026/06/img_8959.jpg, U/2026/06/december_christmas4.jpg (alt december_christmas4) |
| 5 | U/2026/07/5.png | ●お正月 ●お餅つき | U/2026/06/oshogatsu.jpg, U/2026/06/mochitsuki2.jpg (alt mochitsuki2), U/2026/06/january_mochitsuki_boy.jpg, U/2026/06/january_shishimai.jpg |
| 6 | U/2026/07/6.png | ●節分 ●バレンタインデー | U/2026/06/img_5603.jpg, U/2026/05/img_0982.jpg, U/2026/06/ab9ee14e-fedd-4cf0-9544-701a1740d5ea_1_105_c.jpeg, U/2026/05/img_2783.jpg |
| 7 | U/2026/07/7.png | ●ひな祭り ●発表会 | U/2026/06/springperformance_2_2.png, U/2026/06/e799bae8a1a8e4bc9a2025.jpg, U/2026/06/20240227_234552279_ios.jpg, U/2026/06/e3819de38289e3828ae38293e38194e99b9b.jpg |
| 8 | U/2026/07/8.png | ●エッグハント ●アースデー ●郵便・お仕事 | U/2026/06/img_9162.jpg, U/2026/07/img_7082-edited.jpg, U/2026/06/img_7449.jpg, U/2026/06/img_3801-1.jpg |
| 9 | U/2026/07/9.png | ●こどもの日 ●お店屋さん ●運動会 | U/2026/07/shopping-1.jpg, U/2026/07/niji_2.jpg, U/2026/06/march_2_2.jpg, U/2026/07/img_7051.jpeg |
| 10 | U/2026/07/10.png | ●卒園式 ●父の日 | U/2026/07/june_1.jpg, U/2026/07/img_2124-1.jpg, U/2026/07/june_fathers_day.jpg, U/2026/07/june_graduation_new.jpg |
| 11 | U/2026/07/11.png | ●サマーキャンプ ●ハワイアンパーティー | U/2026/07/july_hawaii_party.jpg, U/2026/07/july_color_water.jpg, U/2026/07/july_nagashi_somen.jpg, U/2026/07/july_suikawari.jpg |
| 12 | U/2026/07/12.png | ●サマーキャンプ ●夏祭り | U/2026/07/img_2685.jpg, U/2026/07/img_2793.jpg, U/2026/07/img_4162.jpg, U/2026/07/img_3319.jpg |

The H3 text uses a full-width space between events (「●入園・進級　●オープンハウス」); keep it exactly.

### その他の行事 (after month 12)

- Heading image: U/2026/07/sonohoka-gyoji-event.png (800x132)
- Gallery (columns-default, 2 images at 388x388): U/2026/07/event2.jpg, U/2026/07/event1.jpg

### Other images

- Cover banner: U/2026/06/e5b9b4e99693e8a18ce4ba8be38390e3838ae383bc2.jpg (1024x213)
- Full-width band: U/2026/07/header-full-width.jpg

## Visible text (main)

```text
保育園・幼稚園共に、基本的な年間行事は同じです。週替わりのトピックは全年齢共通ですが、それぞれの年齢に合わせた内容で活動します。日々の活動内容を通しても、子供たちの確かな成長を感じることができます。

●入園・進級　●オープンハウス
9月は、初めての園生活にドキドキしているお友達や、進級してワクワクしているお友達が新しい一年のスタートを切る大切な時期です。子どもたちのペースを見守りながらゆっくりと過ごしていきます。敬老の日は、おじいちゃん・おばあちゃんへ心を込めて手紙を書きます。また自分たちの体について学び、病気から身を守る大切さを知る活動などを行います。

●十五夜　●ハロウィン
子どもたちが楽しみにしているハロウィンでは、保護者のボランティアや先生たちも一緒に仮装し、笑顔いっぱいのパーティーを楽しみます。トリックオアトリートやゲームをして、楽しい一日を過ごします。お月見では、日本の伝統行事に親しみながら、子どもたちが自分たちで月見団子を作って味わいます。秋の訪れを感じ、季節の恵みに感謝する心を育みます。

●七五三　●感謝祭　●ストーンスープ
七五三では、子どもたちの健やかな成長をお祝いし、手作りの千歳飴を自分で作った千歳飴袋に入れて持ち帰ります。サンクスギビングでは、スープの具材を持ち寄ってストーンスープを作り、自然の恵みに感謝しながら味わいます。

●クリスマス　●大掃除
子どもたちが楽しみにしているクリスマス会を行います。サンタさんの登場に目を輝かせながら、歌やゲームを楽しみ、温かな雰囲気の中で特別なひとときを過ごします。また、一年の締めくくりとして、みんなで大掃除を行い、身の回りをきれいにする大切さを学びます。年始に向けて正月飾りを作り、新しい年を迎える準備をしながら、日本の年末年始の文化にも親しみます。

●お正月　●お餅つき
羽根つきやこま回し、福笑いなどのお正月遊びを通して、日本の伝統文化を楽しく体験します。園内で餅つきを行い、つきたてのお餅を味わいながら、新しい年の始まりを一緒に笑顔でお祝いします。

●節分　●バレンタインデー
節分では鬼が登場し、子どもたちは元気いっぱい「おにはそと～！」と、豆まきをしながら、健康で元気に過ごせるよう願います。バレンタインデーには、お友だちや家族へ「大好き」の気持ちを伝え、思いやりの心を育みます。また、「いろいろな国」をテーマに、世界の文化や食べ物、言葉にふれながら、子どもたちの興味を広げていきます。

●ひな祭り　●発表会
ひな祭りや春をテーマにした活動を楽しみます。ひな祭りでは、七段飾りのひな人形を園に飾り、春らしい華やかな雰囲気を味わいます。また、クラスでは手作りのかわいいひな人形を作ります。発表会では、本番に向けて子どもたちが一生懸命練習に取り組みます。年少・年中は歌や合奏を、年長は劇を披露し、できるようになったことを自信いっぱいに表現します。子供たちの大きな成長を感じることができる行事の一つです。

●エッグハント　●アースデー　●郵便・お仕事
エッグハントやアースデーなど、春ならではの活動を楽しみます。月のトピックでは、「いろいろなお仕事」をテーマに、保護者の方にお仕事を紹介していただき、身近な社会への興味を広げます。また、年長組は郵便屋さんになり、各クラスへお手紙を届けます。子どもたちはお友だちや家族に手紙を書くことで、文字を書く楽しさや、気持ちを伝える喜びを学びます。保護者の方にも「すぎのこポスト」へお手紙を入れていただき、心のこもったお手紙交換を楽しみます。

●こどもの日　●お店屋さん　●運動会
運動会は、子どもたちが楽しみにしている大きな行事のひとつです。玉入れやリレー、障害物競走など、日本の運動会ならではの競技に全力で取り組みます。保護者参加競技では、お父さん・お母さんの頑張る姿に子どもたちも大きな声援を送り、家族みんなで楽しめる温かい一日となります。母の日は、大好きなお母さんへ歌と心のこもった手作りのプレゼントで感謝の気持ちを伝えます。また、お店屋さんごっこでは、お店の人やお客さんになってやりとりを楽しみ、実際のお店へクラスで出かける体験も取り入れ、身近な生活への興味を広げます。

●卒園式　●父の日
一年の締めくくりとなるこの月は、卒園や進級に向けた大切な時期です。年長クラスは卒園式の練習を通して、キンダーガーテンへ進む心の準備を整えていきます。卒園式では、一人ひとりが卒園証書を受け取る姿に、これまでの日々の成長が感じられます。進級する子どもたちも、一つお兄さん・お姉さんになる喜びを感じながら、新しいステップへ向かいます。父の日には、歌と手作りのプレゼントで大好きなお父さんに感謝の気持ちを伝えます。

●サマーキャンプ　●ハワイアンパーティー
7月からは幼稚園のサマーキャンプが始まり、保育園も一緒に夏らしいイベントを楽しみます。毎週かわる様々な夏のテーマに沿って、子どもたちは元気いっぱいに外で活動します。流しそうめんやスイカ割では、日本の夏を食を通して体験し、ハワイアンパーティーではゲストによるフラダンスや演奏を楽しみます。

●サマーキャンプ　●夏祭り
夏のプログラムでは、水遊びやお散歩など、外での活動を中心に元気いっぱい過ごします。中でも一番人気の夏祭りでは、浴衣や甚平を着て、ヨーヨー釣りやくじ引き、輪投げなどの縁日やお化け屋敷を楽しみます。お祭りの締めくくりは、手作りのお神輿。年長クラスが「わっしょい！わっしょい！」と元気に担ぎ、みんなで盆踊りをします。保護者の皆さまにもボランティアとして参加していただき、夏ならではの特別な一日を過ごします。朝からお帰りの時間まで、子どもたちにとってたくさんの夏の思い出ができるプログラムです。
```
