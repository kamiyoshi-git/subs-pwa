# サブスク管理

サブスクの料金と請求日を管理するアプリ(PWA)です。ビルドは不要で、このフォルダの中身をHTTPSのサイトに置くだけで動きます。

## GitHub Pagesに置く

1. GitHubで新しいリポジトリを作る(無料プランではPublicにする)
2. 「uploading an existing file」を開き、このフォルダの**中身**をすべてドラッグしてCommitする
3. Settings → Pages → Branchで`main`と`/ (root)`を選んでSaveする
4. 数分後、`https://ユーザー名.github.io/リポジトリ名/`で開ける

## 端末に入れる

- iPhone:Safariで開き、共有 → ホーム画面に追加
- Android:Chromeで開き、メニュー → ホーム画面に追加(またはアプリをインストール)
- PC:ChromeかEdgeで開き、アドレスバー右のインストールボタン

iPhoneではSafariとホーム画面のアプリでデータが別になります。登録や復元は、ホーム画面に追加したアプリで行ってください。

## データ

登録内容は端末の中(localStorage)だけに保存され、どこにも送信されません。ブラウザのデータを消すと一緒に消えるので、「バックアップを保存」をときどき使ってください。バックアップのファイルは、公開リポジトリに入れないでください。

## ライセンス

同梱フォントLibre FranklinはSIL Open Font License 1.1です(`libre-franklin-LICENSE.txt`)。
