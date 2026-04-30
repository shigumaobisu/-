const drugList = [
    // --- 在庫薬（常に表示したいもの） ---
    { name: "アンテベート (ベタメタゾン酪酸プロピオン酸)", rank: 4, type: "軟膏/クリーム", stock: true },
    { name: "マイザー (ジフルプレドナート)", rank: 4, type: "軟膏/クリーム", stock: true },
    { name: "エクラー (デキサメタゾンプロピオン酸)", rank: 3, type: "軟膏/クリーム/L", stock: true },
    { name: "リンデロン-V (ベタメタゾン吉草酸)", rank: 3, type: "軟膏0.12%", stock: true },
    { name: "リンデロン-VG (ベタメタゾン吉草酸・ゲンタマイシン)", rank: 3, type: "軟膏/クリーム/L", stock: true },
    { name: "ボアラ (デキサメタゾン吉草酸)", rank: 3, type: "軟膏/クリーム", stock: true },
    { name: "リドメックスコーワ (プレドニゾロン吉草酸酢酸)", rank: 2, type: "軟膏/L", stock: true },
    { name: "ロコイド (ヒドロコルチゾン酪酸)", rank: 2, type: "軟膏/クリーム", stock: true },
    { name: "ナサデルム (デキサメタゾンプロピオン酸)", rank: 2, type: "GE (クリーム/L)", stock: true },
    { name: "ダイアコート (ジフルラゾン)", rank: 5, type: "軟膏/クリーム", stock: true },
    { name: "フルメタ (モメタゾンフランカルボン酸)", rank: 4, type: "軟膏", stock: true },
    { name: "リンデロン-DP (ベタメタゾンジプロピオン酸)", rank: 4, type: "軟膏", stock: true },
    { name: "トプシム (フルオシノニド)", rank: 4, type: "ローション", stock: true },
    { name: "オイラックスH (ヒドロコルチゾン配合)", rank: 1, type: "クリーム", stock: true },
    { name: "クロベタゾールプロピオン酸エステル", rank: 5, type: "GE (軟膏/C/L)", stock: true },
    { name: "デキサメタゾンプロピオン酸エステル", rank: 4, type: "GE (クリーム)", stock: true },

    // --- 在庫外（検索時のみ表示される収載薬） ---
    { name: "デルモベート (クロベタゾール)", rank: 5, type: "1群 (収載薬)", stock: false },
    { name: "ジフラール (ジフルラゾン)", rank: 5, type: "1群 (収載薬)", stock: false },
    { name: "パンデル (酪酸プロピオン酸ヒドロコルチゾン)", rank: 4, type: "2群 (収載薬)", stock: false },
    { name: "ネリゾナ (ジフルコルトロン)", rank: 4, type: "2群 (収載薬)", stock: false },
    { name: "テクスメテン (ジフルコルトロン)", rank: 4, type: "2群 (収載薬)", stock: false },
    { name: "メサデルム (デキサメタゾンプロピオン酸)", rank: 3, type: "3群 (収載薬)", stock: false },
    { name: "ベトネベート (ベタメタゾン吉草酸)", rank: 3, type: "3群 (収載薬)", stock: false },
    { name: "メデトール (デキサメタゾン吉草酸)", rank: 3, type: "3群 (収載薬)", stock: false },
    { name: "フルコート (フルオシノロンアセトニド)", rank: 3, type: "3群 (収載薬)", stock: false },
    { name: "プロパデルム (ベクロメタゾンプロピオン酸)", rank: 3, type: "3群 (収載薬)", stock: false },
    { name: "キンダベート (クロベタゾン酪酸)", rank: 2, type: "4群 (収載薬)", stock: false },
    { name: "アルメタ (アルクロメタゾンプロピオン酸)", rank: 2, type: "4群 (収載薬)", stock: false },
    { name: "レダコート (トリアムシノロンアセトニド)", rank: 2, type: "4群 (収載薬)", stock: false },
    { name: "プレドニゾロン (プレドニゾロン)", rank: 1, type: "5群 (収載薬)", stock: false }
];

const rankLabels = {
    5: { text: "1群: Strongest", class: "rank-5" },
    4: { text: "2群: Very Strong", class: "rank-4" },
    3: { text: "3群: Strong", class: "rank-3" },
    2: { text: "4群: Medium", class: "rank-2" },
    1: { text: "5群: Weak", class: "rank-1" }
};

function search() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const resultArea = document.getElementById('resultArea');
    resultArea.innerHTML = '';

    let filtered;
    if (query === '') {
        // 何も入力されていない時は「在庫あり」のみ表示
        filtered = drugList.filter(d => d.stock === true);
    } else {
        // 入力がある時は、在庫に関係なく全件から検索
        filtered = drugList.filter(d => 
            d.name.includes(query) || d.type.includes(query)
        );
    }

    filtered.forEach(drug => {
        const rankInfo = rankLabels[drug.rank];
        const card = document.createElement('div');
        // 在庫外のものは少し透過させるなどのデザイン分けも可能
        card.className = `card ${rankInfo.class} ${drug.stock ? '' : 'not-in-stock'}`;
        
        card.innerHTML = `
            <div class="rank-tag">${rankInfo.text}</div>
            <div class="drug-name">${drug.name}</div>
            <div class="drug-type">${drug.type} ${drug.stock ? '' : '<span class="external-label">(在庫外)</span>'}</div>
        `;
        resultArea.appendChild(card);
    });
}

window.onload = search;