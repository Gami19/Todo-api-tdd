export interface Todo{
    id: string;     // Todoの一意識別子
    title: string;  // Todoのタイトル
    description?: string; // 詳細説明（オプション）
    completed: boolean; // 完了状態
    createdAt: Date // 作成日時
    updatedAt: Date // 更新日時
}

export interface CreateTodoDTO{
    title: string; //
    description?: string;
}