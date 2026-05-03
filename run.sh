#!/bin/bash

# DevLearn - Webアプリ開発学習アプリ起動スクリプト

echo "🚀 DevLearn を起動しています..."
echo ""

# Pythonバージョン確認
if ! command -v python3 &> /dev/null; then
    echo "❌ Python3 がインストールされていません"
    exit 1
fi

# 依存パッケージ確認・インストール
echo "📦 依存パッケージを確認しています..."
pip3 install -q -r requirements.txt 2>/dev/null

if [ $? -eq 0 ]; then
    echo "✓ パッケージの確認完了"
else
    echo "⚠️  パッケージのインストール中..."
    pip3 install -r requirements.txt
fi

echo ""
echo "✅準備完了！"
echo ""
echo "🌐 ブラウザで以下にアクセスしてください："
echo "   http://localhost:5001"
echo ""
echo "⏹️  終了するには Ctrl+C を押してください"
echo ""

# Flaskアプリ起動
python3 app.py
