# Clay Table to Graph Switcher

Clayのテーブルページとグラフページをワンクリックで切り替えるChrome拡張機能です。

## 機能

- **テーブル → グラフ**: テーブルページからグラフページに瞬時に切り替え
- **グラフ → テーブル**: グラフページからテーブルページに瞬時に切り替え
- シンプルなUI: ボタン1つで簡単操作

## URL変換例

### テーブル → グラフ
```
変換前: https://app.clay.com/workspaces/445127/workbooks/wb_0sww1hyzuaGWYtsahHA/tables/t_0t4gf66tBpGFHzPGAi4/views/gv_0t4gf66hMey4Ar2ckiA

変換後: https://app.clay.com/workspaces/445127/workbooks/wb_0sww1hyzuaGWYtsahHA/graphs/t_0t4gf66tBpGFHzPGAi4/views/gv_0t4gf66hMey4Ar2ckiA
```

## インストール方法

1. **Chrome拡張機能ページを開く**
   - Chromeで `chrome://extensions/` にアクセス

2. **デベロッパーモードを有効化**
   - 右上の「デベロッパーモード」トグルをONにする

3. **拡張機能を読み込む**
   - 「パッケージ化されていない拡張機能を読み込む」ボタンをクリック
   - このフォルダ (`clay-table-to-graph-switcher`) を選択

4. **完了！**
   - 拡張機能がインストールされました
   - Clayのページでアイコンをクリックして使用できます

## 使い方

1. Clayのテーブルページまたはグラフページを開く
2. ブラウザのツールバーで拡張機能アイコンをクリック
3. 「Switch to Graph View」または「Switch to Table View」ボタンをクリック
4. 自動的にページが切り替わります

## 必要な権限

- `activeTab`: 現在開いているタブのURLを取得・変更するために必要
- `scripting`: ページの情報を読み取るために必要
- `app.clay.com/*`: Clayドメインでのみ動作

## トラブルシューティング

### 拡張機能が動作しない場合

1. Clayのページ（`app.clay.com`）を開いていることを確認
2. テーブルまたはグラフページであることを確認（URLに`/tables/`または`/graphs/`が含まれている）
3. 拡張機能を再読み込み（`chrome://extensions/`で「更新」ボタンをクリック）

## バージョン

- **1.0** - 初回リリース
  - テーブル⇔グラフの切り替え機能
  - シンプルなUI

## ライセンス

MIT License

