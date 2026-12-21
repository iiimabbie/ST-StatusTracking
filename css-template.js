export const cssTemplate = `/* ========================================
   Status Tracking 自訂樣式模板
   ======================================== */

/* -------------------- 1. 主面板容器 -------------------- */
/* 整個狀態面板的最外層容器 */
#status-tracking-panel .status-panel {
  /* 背景、邊框、圓角、陰影等 */
}

/* 當面板位於左側時 */
#status-tracking-panel .status-panel.left {

}

/* 當面板位於右側時 */
#status-tracking-panel .status-panel.right {

}

/* 當面板處於收合狀態時 */
#status-tracking-panel .status-panel.collapsed {

}


/* -------------------- 2. 收合按鈕 -------------------- */
/* 面板收合/展開的切換按鈕 */
#status-tracking-panel .collapse-toggle {

}

/* 收合按鈕內的圖示 */
#status-tracking-panel .collapse-toggle i {

}


/* -------------------- 3. 面板內容區 -------------------- */
/* 包含所有內容的主區域（收合時會隱藏） */
#status-tracking-panel .panel-content {

}


/* -------------------- 4. 標題區塊 -------------------- */
/* 面板頂部的標題區域 */
#status-tracking-panel .panel-header {

}

/* 標題文字 */
#status-tracking-panel .panel-header h3 {

}


/* -------------------- 5. 固定資訊區塊 -------------------- */
/* 包含時間、地點、天氣、新鮮事的區域 */
#status-tracking-panel .fixed-info-section {

}

/* 資訊項目容器（時間/地點/天氣） */
#status-tracking-panel .info-item {

}

/* 資訊項目內的每個 div */
#status-tracking-panel .info-item > div {

}

/* 資訊圖示（📅📍🌤️） */
#status-tracking-panel .info-icon {

}

/* 資訊文字 */
#status-tracking-panel .info-text {

}


/* -------------------- 6. 新鮮事區塊 -------------------- */
/* 新鮮事區塊外層容器 */
#status-tracking-panel .news-section {

}

/* 新鮮事區塊內層容器 */
#status-tracking-panel .news-section2 {

}

/* 新鮮事標題【新鮮事】 */
#status-tracking-panel .news-header {

}

/* 新鮮事內容容器（包含分隔線、標題、內文） */
#status-tracking-panel .news-no-header {

}

/* 新鮮事分隔線 */
#status-tracking-panel .news-divider {

}

/* 新鮮事標題文字 */
#status-tracking-panel .news-title {

}

/* 新鮮事內文 */
#status-tracking-panel .news-content {

}


/* -------------------- 7. 自訂欄位區塊 -------------------- */
/* 用戶自訂欄位的容器 */
#status-tracking-panel .custom-fields-section {

}

/* 狀態清單容器 */
#status-tracking-panel .status-list {

}

/* 單個狀態項目 */
#status-tracking-panel .status-item {

}

/* 狀態名稱（欄位標題） */
#status-tracking-panel .status-name {

}

/* 狀態值容器 */
#status-tracking-panel .status-value {

}

/* 文字類型的狀態值 */
#status-tracking-panel .value-text {

}


/* -------------------- 8. 進度條（數字類型欄位） -------------------- */
/* 進度條外層容器 */
#status-tracking-panel .progress-bar-container {
  /* 注意：此元素使用 CSS 變數控制顏色
     --progress-low-color: 低值顏色
     --progress-high-color: 高值顏色 */
}

/* 進度條填充部分 */
#status-tracking-panel .progress-bar-fill {

}

/* 進度條上的數字文字 */
#status-tracking-panel .progress-text {

}


/* -------------------- 9. 空狀態提示 -------------------- */
/* 當沒有設定任何欄位時顯示的提示文字 */
#status-tracking-panel .empty-hint {

}


/* -------------------- 10. 按鈕區 -------------------- */
/* 底部按鈕區域容器 */
#status-tracking-panel .panel-actions {

}

/* 按鈕樣式（繼承自 ST 的 .menu_button） */
#status-tracking-panel .panel-actions .menu_button {

}

/* 按鈕內的圖示 */
#status-tracking-panel .panel-actions .menu_button i {

}


/* ========================================
   使用說明
   ======================================== */
/*
1. 複製需要修改的區塊到下方
2. 在大括號 {} 內添加你的 CSS 樣式
3. 使用 !important 確保樣式優先級
4. 點擊彈窗下方的「確定」按鈕套用

範例：
#status-tracking-panel .status-panel {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
  border-radius: 16px !important;
}

#status-tracking-panel .status-name {
  color: #ffd700 !important;
  font-weight: bold !important;
}
*/
`;