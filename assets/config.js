/*
 * ここを書き換えるだけでサイトの内容が変わります。
 * url が "" (空) のリンクは「準備中」と表示されます。
 */
window.SITE_CONFIG = {
  name: "maepu",
  kana: "まえぷ",
  tagline: "技術記事・つくったもの・考えていることを、ここにまとめています。",
  avatar: "", // 例: "assets/avatar.png"（空ならイニシャルを表示）

  categories: [
    {
      id: "tech",
      title: "技術記事",
      description: "開発や技術についての記事・登壇資料",
      links: [
        { service: "zenn",  label: "Zenn",  url: "https://zenn.dev/maepu" },
        { service: "qiita", label: "Qiita", url: "https://qiita.com/maepu_qiita" },
        { service: "speakerdeck", label: "Speaker Deck", url: "https://speakerdeck.com/maepu" },
      ],
    },
    {
      id: "works",
      title: "作品・プロダクト",
      description: "つくったもの・プロトタイプ",
      links: [
        { service: "protopedia", label: "ProtoPedia", url: "https://protopedia.net/prototyper/maepu" },
        { service: "github", label: "GitHub", url: "https://github.com/maepu-space" },
      ],
    },
    {
      id: "thoughts",
      title: "考え",
      description: "日々考えていること",
      links: [
        { service: "note", label: "note", url: "https://note.com/maepu_space" },
      ],
    },
    {
      id: "sns",
      title: "SNS",
      description: "フォローお気軽にどうぞ",
      links: [
        { service: "x",         label: "X",         url: "https://x.com/maepu_space" },
        { service: "instagram", label: "Instagram", url: "https://www.instagram.com/maepu_space/" },
      ],
    },
  ],
};
