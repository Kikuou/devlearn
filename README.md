# DevLearn | Webアプリ開発学習プラットフォーム

初心者向けのWebアプリ開発学習教材です。**質問共有アプリを作りながら**、HTMLからデプロイまでの全体像を段階的に習得できます。

## ✨ 特徴

- **9ステップの段階的学習**: HTMLの基本 → JavaScript → Flask → デプロイまで
- **1画面1タスク設計**: 毎回「次に何をやるか」が明確
- **専門用語の即座説明**: クリックで詳細な説明が表示される
- **Claude Codeとの連携**: 開発指示文（プロンプト）がテンプレート化されている
- **エラー解説ページ**: よくあるエラーの原因と対処法を即座に確認可能
- **進捗管理機能**: localStorageで学習進捗を自動保存
- **アカデミックすぎず実用的**: 初心者が迷わないUI設計

## 🚀 クイックスタート

### 1. セットアップ

```bash
# 依存パッケージをインストール
pip install -r requirements.txt

# アプリを起動
python app.py
```

### 2. ブラウザで開く

```
http://localhost:5001
```

### 3. 学習を開始する

- ホームページから「学習を始める」をクリック
- ステップ1（HTML画面を表示する）から開始
- 各ステップでプロンプト補助を使ってClaude Codeに依頼
- ローカルで実装・確認してから次へ進む

## 📁 フォルダ構成

```
アプリ開発学習アプリ/
├── app.py                   # Flask アプリケーション本体
├── requirements.txt         # 依存パッケージ一覧
├── README.md               # このファイル
│
├── data/                    # 教材データ（JSON形式）
│   ├── lessons.json         # 9ステップの学習内容
│   ├── terms.json           # 40+の専門用語
│   ├── prompts.json         # Claude Code用プロンプトテンプレート
│   └── errors.json          # よくあるエラーと対処法
│
├── templates/               # Jinja2 HTMLテンプレート
│   ├── base.html            # 全ページのベーステンプレート
│   ├── index.html           # ホームページ（ステップ一覧）
│   ├── lesson.html          # 学習ページ（詳細）
│   ├── terms.html           # 用語集一覧
│   ├── term_detail.html     # 用語詳細ページ
│   ├── prompts.html         # プロンプト補助一覧
│   ├── prompt_detail.html   # プロンプト詳細（コピー可能）
│   ├── errors.html          # エラー解説一覧
│   ├── error_detail.html    # エラー詳細ページ
│   └── 404.html             # 404エラーページ
│
└── static/                  # CSS・JavaScript
    ├── css/
    │   └── style.css        # 全サイト共通スタイル
    └── js/
        └── main.js          # 用語ポップアップ等の機能
```

## 📚 学習ステップ一覧

| Step | タイトル | 概要 | 所要時間 |
|------|---------|------|---------|
| 1 | HTML画面を表示する | Flaskで最初のページをブラウザに表示 | 15分 |
| 2 | 入力フォームを作る | HTMLのformタグで質問を投稿するUI | 20分 |
| 3 | ボタンで質問を追加する | JavaScriptでページリロードなしに動的追加 | 25分 |
| 4 | 質問一覧を表示する | Flaskからテンプレートへのデータ渡し | 25分 |
| 5 | localStorageに保存する | ブラウザにデータを永続保存 | 30分 |
| 6 | 質問を削除する | 削除ボタンとインデックス管理 | 25分 |
| 7 | 管理者画面の考え方 | ルーティングで画面を分ける設計 | 30分 |
| 8 | エラーを読んで修正する | トレースバックの読み方とデバッグ | 30分 |
| 9 | デプロイの流れを理解する | GitHub・Render・環境変数の基礎 | 40分 |

**合計：240分（4時間）**

## 🎓 学習で習得できること

### 技術スキル
- ✅ Flask（Python Webフレームワーク）の基本
- ✅ HTML・CSS・JavaScriptの連携
- ✅ form送信（GET/POST）の違い
- ✅ Jinja2テンプレートエンジン
- ✅ localStorageによるクライアント側データ保存
- ✅ DOM操作とイベントリスニング
- ✅ ルーティング設計
- ✅ エラー対応の考え方
- ✅ デプロイフロー（GitHub→Render）

### 開発用語
- 40以上のWeb開発の専門用語を習得
- 各用語は「短い説明」「詳しい説明」「一般的な誤解」に分かれており、段階的に理解可能

### Claude Codeとの連携スキル
- 効果的な開発指示文（プロンプト）の書き方
- 「何をしたいのか」「どのファイルを変更するか」を明確に伝える方法

## 💾 データの永続化

このアプリは**ブラウザのlocalStorage**を使って、以下の情報を保存します：

```javascript
{
  "completed_lessons": [1, 2, 3, ...],    // 完了したステップID
  "viewed_lessons": [1, 2, 3, ...],       // 閲覧したステップID
  "viewed_terms": ["flask", "html", ...], // 閲覧した用語ID
  "used_prompts": ["p01", "p02", ...],    // 使用したプロンプトID
  "checked_errors": ["e01", "e02", ...],  // 確認したエラーID
  "lesson_checks": {                       // 各ステップのチェックリスト状況
    "1": [0, 1, 2],
    "2": [0, 1],
    ...
  }
}
```

- **保存場所**: ブラウザのLocal Storage（ドメイン別）
- **削除方法**: 開発者ツール → Application → Local Storage → データ削除
- **バックアップ方法**: デベロッパーツールの Console で以下を実行
  ```javascript
  copy(JSON.stringify(localStorage.getItem('devlearn_progress')))
  ```

## 🔧 カスタマイズ方法

### 新しいステップを追加する

1. `data/lessons.json` に新しいレッスンオブジェクトを追加

```json
{
  "id": 10,
  "title": "〇〇の機能を追加する",
  "subtitle": "サブタイトル",
  "category": "新カテゴリ",
  "estimated_minutes": 30,
  "description": "説明文...",
  "learning_goals": ["目標1", "目標2"],
  "terms": ["term_id1", "term_id2"],
  "steps": [ /* 実装手順 */ ],
  "hints": [ /* ヒント */ ],
  "check_items": [ /* チェックリスト */ ],
  "claude_prompt_id": "p10",
  "error_ids": ["e01"]
}
```

2. 対応する`prompts.json`のエントリを追加

3. サーバーを再起動して反映

### 新しい用語を追加する

`data/terms.json` に新しい用語を追加：

```json
{
  "new_term": {
    "id": "new_term",
    "term": "新しい用語",
    "short_description": "短い説明",
    "context_description": "詳しい説明...",
    "prompt_usage": "Claude Codeでの使い方例",
    "common_misunderstanding": "よくある誤解",
    "category": "カテゴリ",
    "related_terms": ["existing_term"]
  }
}
```

### スタイルをカスタマイズする

`static/css/style.css` の `:root` 変数を編集：

```css
:root {
  --color-primary: #2563eb;      /* メインカラー */
  --color-success: #16a34a;      /* 成功カラー */
  --color-text: #1c1917;         /* テキストカラー */
  --radius: 8px;                 /* ボーダー丸み */
  /* ... その他の設定 */
}
```

## 🌍 デプロイ方法

このアプリをRenderで本番環境に公開する手順：

### 1. GitHubにアップロード

```bash
git init
git add .
git commit -m "Initial commit: DevLearn app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/devlearn.git
git push -u origin main
```

### 2. Renderで新規Web Serviceを作成

1. [Render.com](https://render.com) にアクセス
2. 「New Web Service」をクリック
3. GitHubリポジトリを連携
4. 以下を設定：
   - **Environment**: Python
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn app:app`

### 3. 環境変数を設定（オプション）

Renderのダッシュボード → Environment を開いて：
```
SECRET_KEY = your-random-secret-key-here
```

### 4. デプロイ

Gitにpushするたびに自動デプロイされます。

```bash
git push origin main  # 自動的にRenderにデプロイ開始
```

Renderのログで進捗を確認できます。

## 🔮 今後の拡張案

### フェーズ2: フロントエンドフレームワーク
- React/Vue版の同ステップ作成
- コンポーネント思想の学習
- 状態管理の基礎

### フェーズ3: 本格的なデータベース
- PostgreSQL・MySQL の学習
- SQLiteからの移行
- マイグレーション管理

### フェーズ4: バックエンド応用
- API設計（RESTful）
- 認証・認可（JWT）
- テスト駆動開発（TDD）

### フェーズ5: DevOps
- Docker・コンテナ化
- CI/CDパイプライン
- 監視・ロギング

### フェーズ6: 実践プロジェクト
- 複数人での開発を想定
- Pull Request レビュープロセス
- 本番環境での実装パターン

### 学習体験の改善
- ビデオチュートリアル統合
- 自動コード検証機能
- インタラクティブなコード実行環境
- 学習パスの可視化
- 初心者向けQ&Aセクション
- Community Forumの構築

## 📝 技術スタック

| レイヤー | 技術 |
|---------|------|
| Backend | Flask 3.0 |
| Frontend | HTML5 + CSS3 + Vanilla JavaScript |
| Templating | Jinja2 |
| Data | JSON ファイル（ローカル） |
| Storage | Browser Local Storage |
| Deployment | Render.com |
| Version Control | Git + GitHub |

## 🤝 貢献

このアプリをより良くするために、以下のような貢献を歓迎します：

- 🐛 バグ報告
- 💡 新しいステップや用語の提案
- ✏️ テキスト改善
- 🎨 デザイン改善
- 📚 より詳しい説明やコード例

## 📖 参考資料

このアプリで学べる概念についてもっと深く学ぶには：

- **Flask公式ドキュメント**: https://flask.palletsprojects.com/
- **MDN Web Docs**: https://developer.mozilla.org/ja/
- **Jinja2テンプレートエンジン**: https://jinja.palletsprojects.com/
- **JavaScript入門**: https://www.typescriptlang.org/ja/docs/handbook/
- **Render Docs**: https://docs.render.com/

## 📄 ライセンス

このプロジェクトはMITライセンスの下で公開されています。

---

**Happy Learning! 🚀**

質問や問題があれば、このREADMEのディスカッション機能を使うか、Claude Codeで相談してください。
