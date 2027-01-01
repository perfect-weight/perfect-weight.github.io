// assets/i18n.js — ترجمة كاملة لجميع اللغات الـ 13 (الواجهة العامة + حاسبة الأطعمة)
window.SUPPORTED_LOCALES = [
  "ar", "en", "fr", "es", "de", "it", "pt", "zh", "ja", "ko", "tr", "ru", "hi"
];

window.I18N_LABELS = {
  ar: {
    name: "العربية", siteName: "ميزانك الصحي",
    disclaimerShort: "تنبيه: هذه الأدوات تقديرية ولا تغني عن استشارة الطبيب.",
    home: "الرئيسية", about: "من نحن", privacy: "الخصوصية", terms: "الشروط", disclaimer: "إخلاء المسؤولية",
    calculate: "احسب الآن",
    weight: "الوزن (كجم)", height: "الطول (سم)", age: "العمر", sex: "الجنس",
    male: "ذكر", female: "أنثى", activity: "مستوى النشاط",
    actSed: "خامل", actLight: "خفيف", actMod: "متوسط", actActive: "مرتفع",
    waist: "محيط الخصر (سم)", hip: "محيط الورك (سم)", targetWeight: "الوزن المستهدف (كجم)",
    exerciseMin: "مدة التمرين (دقيقة)", meals: "عدد الوجبات / يوم", food: "الطعام (أساس 100غ)", grams: "الكمية (غرام)",
    underweight: "نقص وزن", normal: "طبيعي", overweight: "زيادة وزن", obese: "سمنة",
    healthyRange: "نطاق الوزن الصحي", diffToRange: "الفرق عن النطاق الصحي",
    withinRange: "ضمن النطاق الصحي", belowRange: "أقل من النطاق الصحي", aboveRange: "أعلى من النطاق الصحي",
    foodTitle: "حاسبة السعرات والماكرو", searchFood: "ابحث عن أكلة...", allCats: "كل الفئات",
    add: "إضافة", clear: "مسح", copySummary: "نسخ الملخص", copied: "تم النسخ!",
    dailyTotal: "مجموع اليوم", kcal: "سعرة", protein: "بروتين", carbs: "كارب", fat: "دهون",
    chartTitle: "توزيع الماكرو (رسم بياني)", emptyLog: "لم تضف أي وجبة بعد.", items: "صنف",
    loadError: "تعذر تحميل ملف assets/foods-1000.json", remove: "حذف",
    idealWeightLabel: "الوزن المثالي", bmrLabel: "معدل الأيض الأساسي (BMR)", tdeeLabel: "إجمالي السعرات اليومية (TDEE)",
    waterLabel: "احتياج الماء", deficitLabel: "عجز (-500)", surplusLabel: "فائض (+350)",
    perDay: "يوم", liter: "لتر", gramShort: "غ", week: "أسبوع", weeks: "أسابيع",
    etaLabel: "المدة التقديرية (~0.5 كجم/أسبوع)", burnedLabel: "السعرات المحروقة",
    fastingLabel: "نظام 16:8 — صيام 16 ساعة | نافذة أكل 8 ساعات", perMealLabel: "لكل وجبة"
  },
  en: {
    name: "English", siteName: "Weight & Nutrition Hub",
    disclaimerShort: "Disclaimer: Estimates only; not a substitute for medical advice.",
    home: "Home", about: "About", privacy: "Privacy", terms: "Terms", disclaimer: "Disclaimer",
    calculate: "Calculate",
    weight: "Weight (kg)", height: "Height (cm)", age: "Age", sex: "Sex",
    male: "Male", female: "Female", activity: "Activity Level",
    actSed: "Sedentary", actLight: "Light", actMod: "Moderate", actActive: "Active",
    waist: "Waist (cm)", hip: "Hip (cm)", targetWeight: "Target Weight (kg)",
    exerciseMin: "Exercise (min)", meals: "Meals / Day", food: "Food (100g base)", grams: "Grams",
    underweight: "Underweight", normal: "Normal", overweight: "Overweight", obese: "Obese",
    healthyRange: "Healthy weight range", diffToRange: "Difference to healthy range",
    withinRange: "Within healthy range", belowRange: "Below healthy range", aboveRange: "Above healthy range",
    foodTitle: "Food Calories & Macros", searchFood: "Search food...", allCats: "All categories",
    add: "Add", clear: "Clear", copySummary: "Copy summary", copied: "Copied!",
    dailyTotal: "Daily Total", kcal: "kcal", protein: "Protein", carbs: "Carbs", fat: "Fat",
    chartTitle: "Macro Chart", emptyLog: "No foods added yet.", items: "items",
    loadError: "Failed to load assets/foods-1000.json", remove: "Remove",
    idealWeightLabel: "Ideal Weight", bmrLabel: "BMR", tdeeLabel: "TDEE",
    waterLabel: "Water", deficitLabel: "Deficit (-500)", surplusLabel: "Surplus (+350)",
    perDay: "day", liter: "L", gramShort: "g", week: "week", weeks: "weeks",
    etaLabel: "Estimated time (~0.5 kg/week)", burnedLabel: "Burned",
    fastingLabel: "16:8 Window -> Fast: 16h | Eat: 8h", perMealLabel: "Per meal"
  },
  fr: {
    name: "Français", siteName: "Hub Poids & Nutrition",
    disclaimerShort: "Avertissement : estimations uniquement, pas un avis médical.",
    home: "Accueil", about: "À propos", privacy: "Confidentialité", terms: "Conditions", disclaimer: "Avertissement",
    calculate: "Calculer",
    weight: "Poids (kg)", height: "Taille (cm)", age: "Âge", sex: "Sexe",
    male: "Homme", female: "Femme", activity: "Niveau d'activité",
    actSed: "Sédentaire", actLight: "Léger", actMod: "Modéré", actActive: "Actif",
    waist: "Tour de taille (cm)", hip: "Tour de hanches (cm)", targetWeight: "Poids cible (kg)",
    exerciseMin: "Exercice (min)", meals: "Repas / jour", food: "Aliment (base 100g)", grams: "Grammes",
    underweight: "Insuffisance", normal: "Normal", overweight: "Surpoids", obese: "Obésité",
    healthyRange: "Plage de poids santé", diffToRange: "Écart à la plage santé",
    withinRange: "Dans la plage santé", belowRange: "Sous la plage santé", aboveRange: "Au-dessus de la plage santé",
    foodTitle: "Calories et macros des aliments", searchFood: "Rechercher un aliment...", allCats: "Toutes les catégories",
    add: "Ajouter", clear: "Effacer", copySummary: "Copier le résumé", copied: "Copié !",
    dailyTotal: "Total du jour", kcal: "kcal", protein: "Protéines", carbs: "Glucides", fat: "Lipides",
    chartTitle: "Graphique des macros", emptyLog: "Aucun aliment ajouté.", items: "articles",
    loadError: "Échec du chargement de assets/foods-1000.json", remove: "Supprimer",
    idealWeightLabel: "Poids idéal", bmrLabel: "MB", tdeeLabel: "DEJ",
    waterLabel: "Eau", deficitLabel: "Déficit (-500)", surplusLabel: "Surplus (+350)",
    perDay: "jour", liter: "L", gramShort: "g", week: "semaine", weeks: "semaines",
    etaLabel: "Durée estimée (~0,5 kg/semaine)", burnedLabel: "Brûlées",
    fastingLabel: "Fenêtre 16:8 — Jeûne : 16 h | Repas : 8 h", perMealLabel: "Par repas"
  },
  es: {
    name: "Español", siteName: "Centro de Peso y Nutrición",
    disclaimerShort: "Aviso: solo estimaciones, no sustituye al médico.",
    home: "Inicio", about: "Acerca de", privacy: "Privacidad", terms: "Términos", disclaimer: "Aviso",
    calculate: "Calcular",
    weight: "Peso (kg)", height: "Altura (cm)", age: "Edad", sex: "Sexo",
    male: "Hombre", female: "Mujer", activity: "Nivel de actividad",
    actSed: "Sedentario", actLight: "Ligero", actMod: "Moderado", actActive: "Activo",
    waist: "Cintura (cm)", hip: "Cadera (cm)", targetWeight: "Peso objetivo (kg)",
    exerciseMin: "Ejercicio (min)", meals: "Comidas / día", food: "Alimento (base 100g)", grams: "Gramos",
    underweight: "Bajo peso", normal: "Normal", overweight: "Sobrepeso", obese: "Obesidad",
    healthyRange: "Rango de peso saludable", diffToRange: "Diferencia al rango saludable",
    withinRange: "Dentro del rango saludable", belowRange: "Por debajo del rango saludable", aboveRange: "Por encima del rango saludable",
    foodTitle: "Calorías y macros de alimentos", searchFood: "Buscar alimento...", allCats: "Todas las categorías",
    add: "Añadir", clear: "Limpiar", copySummary: "Copiar resumen", copied: "¡Copiado!",
    dailyTotal: "Total del día", kcal: "kcal", protein: "Proteínas", carbs: "Carbohidratos", fat: "Grasas",
    chartTitle: "Gráfico de macros", emptyLog: "Aún no hay alimentos.", items: "elementos",
    loadError: "Error al cargar assets/foods-1000.json", remove: "Eliminar",
    idealWeightLabel: "Peso ideal", bmrLabel: "TMB", tdeeLabel: "GET",
    waterLabel: "Agua", deficitLabel: "Déficit (-500)", surplusLabel: "Superávit (+350)",
    perDay: "día", liter: "L", gramShort: "g", week: "semana", weeks: "semanas",
    etaLabel: "Tiempo estimado (~0,5 kg/semana)", burnedLabel: "Quemadas",
    fastingLabel: "Ventana 16:8 — Ayuno: 16 h | Comida: 8 h", perMealLabel: "Por comida"
  },
  de: {
    name: "Deutsch", siteName: "Gewicht & Ernährung Hub",
    disclaimerShort: "Hinweis: Nur Schätzwerte, kein Ersatz für ärztlichen Rat.",
    home: "Start", about: "Über uns", privacy: "Datenschutz", terms: "AGB", disclaimer: "Haftungsausschluss",
    calculate: "Berechnen",
    weight: "Gewicht (kg)", height: "Größe (cm)", age: "Alter", sex: "Geschlecht",
    male: "Männlich", female: "Weiblich", activity: "Aktivitätslevel",
    actSed: "Sitzend", actLight: "Leicht", actMod: "Mäßig", actActive: "Aktiv",
    waist: "Taille (cm)", hip: "Hüfte (cm)", targetWeight: "Zielgewicht (kg)",
    exerciseMin: "Training (Min.)", meals: "Mahlzeiten / Tag", food: "Lebensmittel (100g)", grams: "Gramm",
    underweight: "Untergewicht", normal: "Normal", overweight: "Übergewicht", obese: "Adipositas",
    healthyRange: "Gesunder Gewichtsbereich", diffToRange: "Abweichung zum Zielbereich",
    withinRange: "Im gesunden Bereich", belowRange: "Unter dem gesunden Bereich", aboveRange: "Über dem gesunden Bereich",
    foodTitle: "Kalorien & Makros", searchFood: "Lebensmittel suchen...", allCats: "Alle Kategorien",
    add: "Hinzufügen", clear: "Leeren", copySummary: "Zusammenfassung kopieren", copied: "Kopiert!",
    dailyTotal: "Tagesgesamt", kcal: "kcal", protein: "Eiweiß", carbs: "Kohlenhydrate", fat: "Fett",
    chartTitle: "Makro-Diagramm", emptyLog: "Noch keine Lebensmittel hinzugefügt.", items: "Einträge",
    loadError: "Fehler beim Laden von assets/foods-1000.json", remove: "Entfernen",
    idealWeightLabel: "Idealgewicht", bmrLabel: "Grundumsatz", tdeeLabel: "Gesamtumsatz",
    waterLabel: "Wasser", deficitLabel: "Defizit (-500)", surplusLabel: "Überschuss (+350)",
    perDay: "Tag", liter: "L", gramShort: "g", week: "Woche", weeks: "Wochen",
    etaLabel: "Geschätzte Dauer (~0,5 kg/Woche)", burnedLabel: "Verbrannt",
    fastingLabel: "16:8-Fenster — Fasten: 16 Std. | Essen: 8 Std.", perMealLabel: "Pro Mahlzeit"
  },
  it: {
    name: "Italiano", siteName: "Hub Peso e Nutrizione",
    disclaimerShort: "Nota: solo stime, non sostituisce il medico.",
    home: "Home", about: "Chi siamo", privacy: "Privacy", terms: "Termini", disclaimer: "Avvertenze",
    calculate: "Calcola",
    weight: "Peso (kg)", height: "Altezza (cm)", age: "Età", sex: "Sesso",
    male: "Uomo", female: "Donna", activity: "Livello di attività",
    actSed: "Sedentario", actLight: "Leggero", actMod: "Moderato", actActive: "Attivo",
    waist: "Vita (cm)", hip: "Fianchi (cm)", targetWeight: "Peso obiettivo (kg)",
    exerciseMin: "Allenamento (min)", meals: "Pasti / giorno", food: "Alimento (base 100g)", grams: "Grammi",
    underweight: "Sottopeso", normal: "Normale", overweight: "Sovrappeso", obese: "Obesità",
    healthyRange: "Intervallo peso sano", diffToRange: "Differenza dall'intervallo sano",
    withinRange: "Nell'intervallo sano", belowRange: "Sotto l'intervallo sano", aboveRange: "Sopra l'intervallo sano",
    foodTitle: "Calorie e macro alimenti", searchFood: "Cerca alimento...", allCats: "Tutte le categorie",
    add: "Aggiungi", clear: "Svuota", copySummary: "Copia riepilogo", copied: "Copiato!",
    dailyTotal: "Totale giornaliero", kcal: "kcal", protein: "Proteine", carbs: "Carboidrati", fat: "Grassi",
    chartTitle: "Grafico macro", emptyLog: "Nessun alimento aggiunto.", items: "voci",
    loadError: "Impossibile caricare assets/foods-1000.json", remove: "Rimuovi",
    idealWeightLabel: "Peso ideale", bmrLabel: "BMR", tdeeLabel: "TDEE",
    waterLabel: "Acqua", deficitLabel: "Deficit (-500)", surplusLabel: "Surplus (+350)",
    perDay: "giorno", liter: "L", gramShort: "g", week: "settimana", weeks: "settimane",
    etaLabel: "Tempo stimato (~0,5 kg/settimana)", burnedLabel: "Bruciate",
    fastingLabel: "Finestra 16:8 — Digiuno: 16 h | Pasti: 8 h", perMealLabel: "Per pasto"
  },
  pt: {
    name: "Português", siteName: "Hub Peso e Nutrição",
    disclaimerShort: "Aviso: apenas estimativas, não substitui orientação médica.",
    home: "Início", about: "Sobre", privacy: "Privacidade", terms: "Termos", disclaimer: "Aviso legal",
    calculate: "Calcular",
    weight: "Peso (kg)", height: "Altura (cm)", age: "Idade", sex: "Sexo",
    male: "Masculino", female: "Feminino", activity: "Nível de atividade",
    actSed: "Sedentário", actLight: "Leve", actMod: "Moderado", actActive: "Ativo",
    waist: "Cintura (cm)", hip: "Quadril (cm)", targetWeight: "Peso alvo (kg)",
    exerciseMin: "Exercício (min)", meals: "Refeições / dia", food: "Alimento (base 100g)", grams: "Gramas",
    underweight: "Abaixo do peso", normal: "Normal", overweight: "Sobrepeso", obese: "Obesidade",
    healthyRange: "Faixa de peso saudável", diffToRange: "Diferença para a faixa saudável",
    withinRange: "Dentro da faixa saudável", belowRange: "Abaixo da faixa saudável", aboveRange: "Acima da faixa saudável",
    foodTitle: "Calorias e macros dos alimentos", searchFood: "Buscar alimento...", allCats: "Todas as categorias",
    add: "Adicionar", clear: "Limpar", copySummary: "Copiar resumo", copied: "Copiado!",
    dailyTotal: "Total do dia", kcal: "kcal", protein: "Proteínas", carbs: "Carboidratos", fat: "Gorduras",
    chartTitle: "Gráfico de macros", emptyLog: "Nenhum alimento adicionado.", items: "itens",
    loadError: "Falha ao carregar assets/foods-1000.json", remove: "Remover",
    idealWeightLabel: "Peso ideal", bmrLabel: "TMB", tdeeLabel: "GET",
    waterLabel: "Água", deficitLabel: "Déficit (-500)", surplusLabel: "Superávit (+350)",
    perDay: "dia", liter: "L", gramShort: "g", week: "semana", weeks: "semanas",
    etaLabel: "Tempo estimado (~0,5 kg/semana)", burnedLabel: "Queimadas",
    fastingLabel: "Janela 16:8 — Jejum: 16 h | Alimentação: 8 h", perMealLabel: "Por refeição"
  },
  zh: {
    name: "中文", siteName: "体重与营养中心",
    disclaimerShort: "提示：仅为估算，不能替代医生诊断。",
    home: "首页", about: "关于我们", privacy: "隐私政策", terms: "使用条款", disclaimer: "免责声明",
    calculate: "计算",
    weight: "体重 (kg)", height: "身高 (cm)", age: "年龄", sex: "性别",
    male: "男", female: "女", activity: "活动水平",
    actSed: "久坐", actLight: "轻度", actMod: "中度", actActive: "高强度",
    waist: "腰围 (cm)", hip: "臀围 (cm)", targetWeight: "目标体重 (kg)",
    exerciseMin: "运动时长 (分钟)", meals: "每日餐数", food: "食物 (100g基准)", grams: "克数",
    underweight: "偏瘦", normal: "正常", overweight: "超重", obese: "肥胖",
    healthyRange: "健康体重范围", diffToRange: "与健康范围差距",
    withinRange: "处于健康范围内", belowRange: "低于健康范围", aboveRange: "高于健康范围",
    foodTitle: "食物热量与营养素", searchFood: "搜索食物...", allCats: "所有分类",
    add: "添加", clear: "清空", copySummary: "复制摘要", copied: "已复制！",
    dailyTotal: "今日总计", kcal: "千卡", protein: "蛋白质", carbs: "碳水", fat: "脂肪",
    chartTitle: "营养素分布图", emptyLog: "尚未添加任何食物。", items: "项",
    loadError: "无法加载 assets/foods-1000.json", remove: "删除",
    idealWeightLabel: "理想体重", bmrLabel: "基础代谢 (BMR)", tdeeLabel: "每日总消耗 (TDEE)",
    waterLabel: "饮水量", deficitLabel: "缺口 (-500)", surplusLabel: "盈余 (+350)",
    perDay: "天", liter: "升", gramShort: "克", week: "周", weeks: "周",
    etaLabel: "预计时间 (~0.5 kg/周)", burnedLabel: "已消耗",
    fastingLabel: "16:8 窗口 — 禁食 16 小时 | 进食 8 小时", perMealLabel: "每餐"
  },
  ja: {
    name: "日本語", siteName: "体重・栄養ハブ",
    disclaimerShort: "注意：目安であり、医師の診断に代わるものではありません。",
    home: "ホーム", about: "概要", privacy: "プライバシー", terms: "利用規約", disclaimer: "免責事項",
    calculate: "計算する",
    weight: "体重 (kg)", height: "身長 (cm)", age: "年齢", sex: "性別",
    male: "男性", female: "女性", activity: "活動レベル",
    actSed: "座りがち", actLight: "低い", actMod: "普通", actActive: "高い",
    waist: "ウエスト (cm)", hip: "ヒップ (cm)", targetWeight: "目標体重 (kg)",
    exerciseMin: "運動時間 (分)", meals: "食事回数 / 日", food: "食品 (100g基準)", grams: "グラム",
    underweight: "低体重", normal: "標準", overweight: "過体重", obese: "肥満",
    healthyRange: "適正体重範囲", diffToRange: "適正範囲との差",
    withinRange: "適正範囲内", belowRange: "適正範囲未満", aboveRange: "適正範囲超過",
    foodTitle: "食品カロリー＆PFC", searchFood: "食品を検索...", allCats: "すべてのカテゴリー",
    add: "追加", clear: "クリア", copySummary: "要約をコピー", copied: "コピーしました！",
    dailyTotal: "今日の合計", kcal: "kcal", protein: "タンパク質", carbs: "炭水化物", fat: "脂質",
    chartTitle: "PFCグラフ", emptyLog: "まだ食品が追加されていません。", items: "件",
    loadError: "assets/foods-1000.json の読み込みに失敗しました", remove: "削除",
    idealWeightLabel: "理想体重", bmrLabel: "基礎代謝 (BMR)", tdeeLabel: "消費カロリー (TDEE)",
    waterLabel: "水分量", deficitLabel: "赤字 (-500)", surplusLabel: "黒字 (+350)",
    perDay: "日", liter: "L", gramShort: "g", week: "週", weeks: "週間",
    etaLabel: "目安期間 (~0.5 kg/週)", burnedLabel: "消費",
    fastingLabel: "16:8 ウィンドウ — 断食 16時間 | 食事 8時間", perMealLabel: "1食あたり"
  },
  ko: {
    name: "한국어", siteName: "체중·영양 허브",
    disclaimerShort: "안내: 참고용 추정치이며 의학적 진료를 대신하지 않습니다.",
    home: "홈", about: "소개", privacy: "개인정보처리방침", terms: "이용약관", disclaimer: "면책조항",
    calculate: "계산하기",
    weight: "체중 (kg)", height: "신장 (cm)", age: "나이", sex: "성별",
    male: "남성", female: "여성", activity: "활동 수준",
    actSed: "좌식 생활", actLight: "가벼움", actMod: "보통", actActive: "활발함",
    waist: "허리둘레 (cm)", hip: "엉덩이둘레 (cm)", targetWeight: "목표 체중 (kg)",
    exerciseMin: "운동 시간 (분)", meals: "일일 식사 횟수", food: "식품 (100g 기준)", grams: "그램",
    underweight: "저체중", normal: "정상", overweight: "과체중", obese: "비만",
    healthyRange: "건강 체중 범위", diffToRange: "건강 범위와 차이",
    withinRange: "건강 범위 내", belowRange: "건강 범위 미만", aboveRange: "건강 범위 초과",
    foodTitle: "음식 칼로리 및 영양소", searchFood: "음식 검색...", allCats: "전체 카테고리",
    add: "추가", clear: "지우기", copySummary: "요약 복사", copied: "복사됨!",
    dailyTotal: "오늘 합계", kcal: "kcal", protein: "단백질", carbs: "탄수화물", fat: "지방",
    chartTitle: "영양소 차트", emptyLog: "추가된 음식이 없습니다.", items: "개",
    loadError: "assets/foods-1000.json 을 불러오지 못했습니다", remove: "삭제",
    idealWeightLabel: "이상적 체중", bmrLabel: "기초대사량 (BMR)", tdeeLabel: "일일 소비량 (TDEE)",
    waterLabel: "수분량", deficitLabel: "적자 (-500)", surplusLabel: "흑자 (+350)",
    perDay: "일", liter: "L", gramShort: "g", week: "주", weeks: "주",
    etaLabel: "예상 기간 (~0.5 kg/주)", burnedLabel: "소모",
    fastingLabel: "16:8 창 — 단식 16시간 | 식사 8시간", perMealLabel: "끼니당"
  },
  tr: {
    name: "Türkçe", siteName: "Kilo ve Beslenme Merkezi",
    disclaimerShort: "Uyarı: Tahmini değerlerdir, doktor yerine geçmez.",
    home: "Ana Sayfa", about: "Hakkımızda", privacy: "Gizlilik", terms: "Koşullar", disclaimer: "Yasal Uyarı",
    calculate: "Hesapla",
    weight: "Kilo (kg)", height: "Boy (cm)", age: "Yaş", sex: "Cinsiyet",
    male: "Erkek", female: "Kadın", activity: "Aktivite Düzeyi",
    actSed: "Hareketsiz", actLight: "Hafif", actMod: "Orta", actActive: "Aktif",
    waist: "Bel çevresi (cm)", hip: "Kalça çevresi (cm)", targetWeight: "Hedef kilo (kg)",
    exerciseMin: "Egzersiz (dk)", meals: "Öğün / gün", food: "Besin (100g)", grams: "Gram",
    underweight: "Zayıf", normal: "Normal", overweight: "Fazla Kilolu", obese: "Obez",
    healthyRange: "Sağlıklı kilo aralığı", diffToRange: "Sağlıklı aralığa fark",
    withinRange: "Sağlıklı aralıkta", belowRange: "Sağlıklı aralığın altında", aboveRange: "Sağlıklı aralığın üstünde",
    foodTitle: "Besin Kalori ve Makrolar", searchFood: "Besin ara...", allCats: "Tüm kategoriler",
    add: "Ekle", clear: "Temizle", copySummary: "Özeti kopyala", copied: "Kopyalandı!",
    dailyTotal: "Günlük Toplam", kcal: "kcal", protein: "Protein", carbs: "Karbonhidrat", fat: "Yağ",
    chartTitle: "Makro Grafiği", emptyLog: "Henüz besin eklenmedi.", items: "öğe",
    loadError: "assets/foods-1000.json yüklenemedi", remove: "Kaldır",
    idealWeightLabel: "İdeal Kilo", bmrLabel: "BMH", tdeeLabel: "TDEE",
    waterLabel: "Su", deficitLabel: "Açık (-500)", surplusLabel: "Fazla (+350)",
    perDay: "gün", liter: "L", gramShort: "g", week: "hafta", weeks: "hafta",
    etaLabel: "Tahmini süre (~0,5 kg/hafta)", burnedLabel: "Yakılan",
    fastingLabel: "16:8 Pencere — Oruç: 16 sa | Yemek: 8 sa", perMealLabel: "Öğün başına"
  },
  ru: {
    name: "Русский", siteName: "Центр веса и питания",
    disclaimerShort: "Примечание: только оценки, не заменяет врача.",
    home: "Главная", about: "О нас", privacy: "Конфиденциальность", terms: "Условия", disclaimer: "Отказ от ответственности",
    calculate: "Рассчитать",
    weight: "Вес (кг)", height: "Рост (см)", age: "Возраст", sex: "Пол",
    male: "Мужской", female: "Женский", activity: "Уровень активности",
    actSed: "Сидячий", actLight: "Низкий", actMod: "Средний", actActive: "Высокий",
    waist: "Талия (см)", hip: "Бёдра (см)", targetWeight: "Целевой вес (кг)",
    exerciseMin: "Тренировка (мин)", meals: "Приёмов пищи / день", food: "Продукт (100 г)", grams: "Граммы",
    underweight: "Дефицит", normal: "Норма", overweight: "Избыток", obese: "Ожирение",
    healthyRange: "Нормальный диапазон веса", diffToRange: "Разница с нормой",
    withinRange: "В пределах нормы", belowRange: "Ниже нормы", aboveRange: "Выше нормы",
    foodTitle: "Калории и БЖУ продуктов", searchFood: "Поиск продукта...", allCats: "Все категории",
    add: "Добавить", clear: "Очистить", copySummary: "Копировать итог", copied: "Скопировано!",
    dailyTotal: "Итого за день", kcal: "ккал", protein: "Белки", carbs: "Углеводы", fat: "Жиры",
    chartTitle: "График БЖУ", emptyLog: "Продукты ещё не добавлены.", items: "шт.",
    loadError: "Не удалось загрузить assets/foods-1000.json", remove: "Удалить",
    idealWeightLabel: "Идеальный вес", bmrLabel: "БМ", tdeeLabel: "TDEE",
    waterLabel: "Вода", deficitLabel: "Дефицит (-500)", surplusLabel: "Профицит (+350)",
    perDay: "день", liter: "л", gramShort: "г", week: "неделя", weeks: "недель",
    etaLabel: "Оценка срока (~0,5 кг/нед.)", burnedLabel: "Сожжено",
    fastingLabel: "Окно 16:8 — Голод: 16 ч | Еда: 8 ч", perMealLabel: "На приём"
  },
  hi: {
    name: "हिन्दी", siteName: "वज़न और पोषण हब",
    disclaimerShort: "सूचना: केवल अनुमान है, डॉक्टर की सलाह का विकल्प नहीं।",
    home: "होम", about: "हमारे बारे में", privacy: "गोपनीयता", terms: "नियम", disclaimer: "अस्वीकरण",
    calculate: "गणना करें",
    weight: "वज़न (kg)", height: "ऊँचाई (cm)", age: "उम्र", sex: "लिंग",
    male: "पुरुष", female: "महिला", activity: "गतिविधि स्तर",
    actSed: "बैठा हुआ", actLight: "हल्का", actMod: "मध्यम", actActive: "सक्रिय",
    waist: "कमर (cm)", hip: "कूल्हा (cm)", targetWeight: "लक्ष्य वज़न (kg)",
    exerciseMin: "व्यायाम (मिनट)", meals: "भोजन / दिन", food: "भोजन (100g आधार)", grams: "ग्राम",
    underweight: "कम वज़न", normal: "सामान्य", overweight: "अधिक वज़न", obese: "मोटापा",
    healthyRange: "स्वस्थ वज़न सीमा", diffToRange: "स्वस्थ सीमा से अंतर",
    withinRange: "स्वस्थ सीमा में", belowRange: "स्वस्थ सीमा से कम", aboveRange: "स्वस्थ सीमा से अधिक",
    foodTitle: "भोजन कैलोरी और मैक्रो", searchFood: "भोजन खोजें...", allCats: "सभी श्रेणियाँ",
    add: "जोड़ें", clear: "साफ़ करें", copySummary: "सारांश कॉपी करें", copied: "कॉपी हो गया!",
    dailyTotal: "आज का कुल", kcal: "kcal", protein: "प्रोटीन", carbs: "कार्ब्स", fat: "वसा",
    chartTitle: "मैक्रो चार्ट", emptyLog: "अभी कोई भोजन नहीं जोड़ा गया।", items: "आइटम",
    loadError: "assets/foods-1000.json लोड नहीं हो सका", remove: "हटाएँ",
    idealWeightLabel: "आदर्श वज़न", bmrLabel: "BMR", tdeeLabel: "TDEE",
    waterLabel: "पानी", deficitLabel: "घाटा (-500)", surplusLabel: "अधिशेष (+350)",
    perDay: "दिन", liter: "L", gramShort: "g", week: "सप्ताह", weeks: "सप्ताह",
    etaLabel: "अनुमानित समय (~0.5 kg/सप्ताह)", burnedLabel: "बर्न",
    fastingLabel: "16:8 विंडो — उपवास: 16 घंटे | भोजन: 8 घंटे", perMealLabel: "प्रति भोजन"
  }
};

function getActiveLocale() {
  const params = new URLSearchParams(location.search);
  const q = (params.get("lang") || localStorage.getItem("hub_lang") || (navigator.language || "en").slice(0, 2)).toLowerCase();
  return window.SUPPORTED_LOCALES.includes(q) ? q : "en";
}

function applySeoAndDirection(locale, title, description) {
  document.documentElement.lang = locale;
  document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  document.title = title;

  const setMeta = (selector, attr, val) => {
    let tag = document.querySelector(selector);
    if (!tag) {
      tag = document.createElement("meta");
      document.head.appendChild(tag);
    }
    tag.setAttribute(attr, val);
  };
  setMeta('meta[name="description"]', "content", description);
  setMeta('meta[property="og:title"]', "content", title);
  setMeta('meta[property="og:description"]', "content", description);

  const baseUrl = location.origin + location.pathname;
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }
  const toolParam = new URLSearchParams(location.search).get("t");
  canonical.href = baseUrl + (toolParam ? `?t=${encodeURIComponent(toolParam)}&lang=${locale}` : `?lang=${locale}`);

  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((n) => n.remove());
  window.SUPPORTED_LOCALES.forEach((loc) => {
    const link = document.createElement("link");
    link.rel = "alternate";
    link.hreflang = loc;
    link.href = baseUrl + (toolParam ? `?t=${encodeURIComponent(toolParam)}&lang=${loc}` : `?lang=${loc}`);
    document.head.appendChild(link);
  });
}