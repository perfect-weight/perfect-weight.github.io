window.FOOD_DB = [
  { name: { ar: "أرز مطبوخ (100g)", en: "Cooked Rice (100g)", fr: "Riz cuit (100g)", es: "Arroz cocido (100g)", de: "Gekochter Reis (100g)" }, kcal: 130, p: 2.7, c: 28, f: 0.3 },
  { name: { ar: "صدر دجاج مشوي (100g)", en: "Grilled Chicken Breast (100g)", fr: "Blanc de poulet grillé (100g)", es: "Pechuga de pollo a la plancha (100g)", de: "Gegrillte Hähnchenbrust (100g)" }, kcal: 165, p: 31, c: 0, f: 3.6 },
  { name: { ar: "بيض مسلوق (100g)", en: "Boiled Egg (100g)", fr: "Œuf dur (100g)", es: "Huevo cocido (100g)", de: "Gekochtes Ei (100g)" }, kcal: 155, p: 13, c: 1.1, f: 11 },
  { name: { ar: "شوفان جاف (100g)", en: "Rolled Oats (100g)", fr: "Flocons d'avoine (100g)", es: "Avena en hojuelas (100g)", de: "Haferflocken (100g)" }, kcal: 389, p: 17, c: 66, f: 7 },
  { name: { ar: "تفاح (100g)", en: "Apple (100g)", fr: "Pomme (100g)", es: "Manzana (100g)", de: "Apfel (100g)" }, kcal: 52, p: 0.3, c: 14, f: 0.2 },
  { name: { ar: "موز (100g)", en: "Banana (100g)", fr: "Banane (100g)", es: "Plátano (100g)", de: "Banane (100g)" }, kcal: 89, p: 1.1, c: 23, f: 0.3 },
  { name: { ar: "سلمون مشوي (100g)", en: "Grilled Salmon (100g)", fr: "Saumon grillé (100g)", es: "Salmón a la plancha (100g)", de: "Gegrillter Lachs (100g)" }, kcal: 208, p: 20, c: 0, f: 13 },
  { name: { ar: "لبن زبادي قليل الدسم (100g)", en: "Low-fat Yogurt (100g)", fr: "Yaourt allégé (100g)", es: "Yogur bajo en grasa (100g)", de: "Fettarmer Joghurt (100g)" }, kcal: 63, p: 5.3, c: 7, f: 1.6 }
];

window.TOOLS_CATALOG = [
  { slug: "bmi", ar: "حاسبة مؤشر كتلة الجسم (BMI)", en: "BMI Calculator", fr: "Calculateur IMC", es: "Calculadora IMC", de: "BMI-Rechner", it: "Calcolatore BMI", pt: "Calculadora IMC", zh: "BMI 指数计算器", ja: "BMI計算ツール", ko: "BMI 계산기", tr: "BMI Hesaplayıcı", ru: "Калькулятор ИМТ", hi: "BMI कैलकुलेटर" },
  { slug: "ideal-weight", ar: "حاسبة الوزن المثالي", en: "Ideal Weight Calculator", fr: "Poids idéal", es: "Peso ideal", de: "Idealgewicht", it: "Peso ideale", pt: "Peso ideal", zh: "理想体重计算器", ja: "標準体重計算", ko: "이상적 체중 계산기", tr: "İdeal Kilo Hesaplayıcı", ru: "Идеальный вес", hi: "आदर्श वज़न कैलकुलेटर" },
  { slug: "bmr", ar: "معدل الأيض الأساسي (BMR)", en: "BMR Calculator", fr: "Métabolisme de base", es: "Tasa metabólica basal", de: "Grundumsatz", it: "Metabolismo basale (BMR)", pt: "Taxa metabólica basal (BMR)", zh: "基础代谢率 (BMR)", ja: "基礎代謝量 (BMR)", ko: "기초대사량 (BMR)", tr: "Bazal Metabolizma (BMR)", ru: "Базовый метаболизм (BMR)", hi: "BMR कैलकुलेटर" },
  { slug: "tdee", ar: "احتياج السعرات اليومي (TDEE)", en: "TDEE Calorie Calculator", fr: "Dépense calorique (TDEE)", es: "Gasto calórico (TDEE)", de: "Gesamtumsatz (TDEE)", it: "Fabbisogno calorico (TDEE)", pt: "Gasto calórico (TDEE)", zh: "每日总消耗热量 (TDEE)", ja: "1日の消費カロリー (TDEE)", ko: "일일 소비 칼로리 (TDEE)", tr: "Günlük Kalori (TDEE)", ru: "Суточный расход (TDEE)", hi: "दैनिक कैलोरी (TDEE)" },
  { slug: "water", ar: "حاسبة احتياج الماء اليومي", en: "Daily Water Intake Calculator", fr: "Hydratation quotidienne", es: "Consumo diario de agua", de: "Täglicher Wasserbedarf", it: "Fabbisogno d'acqua giornaliero", pt: "Consumo diário de água", zh: "每日饮水量计算器", ja: "1日の水分摂取量", ko: "일일 수분 섭취량", tr: "Günlük Su İhtiyacı", ru: "Норма воды в день", hi: "दैनिक पानी की मात्रा" },
  { slug: "food-calories", ar: "حاسبة السعرات بالأطعمة", en: "Food Calories Calculator", fr: "Calories des aliments", es: "Calorías de alimentos", de: "Lebensmittel-Kalorien", it: "Calorie degli alimenti", pt: "Calorias dos alimentos", zh: "食物热量计算器", ja: "食品カロリー計算", ko: "음식 칼로리 계산기", tr: "Besin Kalori Hesaplayıcı", ru: "Калорийность продуктов", hi: "भोजन कैलोरी कैलकुलेटर" },
  { slug: "calorie-deficit", ar: "حاسبة عجز السعرات للتنحيف", en: "Calorie Deficit Calculator", fr: "Déficit calorique", es: "Déficit calórico", de: "Kaloriendefizit", it: "Deficit calorico", pt: "Déficit calórico", zh: "热量缺口计算器", ja: "カロリー赤字計算", ko: "칼로리 적자 계산기", tr: "Kalori Açığı", ru: "Дефицит калорий", hi: "कैलोरी घाटा कैलकुलेटर" },
  { slug: "calorie-surplus", ar: "حاسبة فائض السعرات للزيادة", en: "Calorie Surplus Calculator", fr: "Surplus calorique", es: "Superávit calórico", de: "Kalorienüberschuss", it: "Surplus calorico", pt: "Superávit calórico", zh: "热量盈余计算器", ja: "カロリー黒字計算", ko: "칼로리 흑자 계산기", tr: "Kalori Fazlası", ru: "Профицит калорий", hi: "कैलोरी अधिशेष कैलकुलेटर" },
  { slug: "macros", ar: "حاسبة الماكروز (بروتين/كارب/دهون)", en: "Macro Calculator", fr: "Macros", es: "Macronutrientes", de: "Makros", it: "Macronutrienti", pt: "Macronutrientes", zh: "三大营养素计算", ja: "PFCバランス計算", ko: "탄단지 계산기", tr: "Makro Hesaplayıcı", ru: "Расчёт БЖУ", hi: "मैक्रो कैलकुलेटर" },
  { slug: "body-fat", ar: "حاسبة نسبة الدهون (Navy)", en: "Body Fat Calculator", fr: "Masse grasse", es: "Porcentaje de grasa", de: "Körperfettanteil", it: "Percentuale massa grassa", pt: "Percentual de gordura", zh: "体脂率计算器", ja: "体脂肪率計算", ko: "체지방률 계산기", tr: "Vücut Yağ Oranı", ru: "Процент жира", hi: "बॉडी फैट कैलकुलेटर" },
  { slug: "lean-mass", ar: "حاسبة الكتلة العضلية الصافية", en: "Lean Body Mass Calculator", fr: "Masse maigre", es: "Masa magra", de: "Magermasse", it: "Massa magra", pt: "Massa magra", zh: "瘦体重计算器", ja: "除脂肪体重計算", ko: "제지방량 계산기", tr: "Yağsız Vücut Kütlesi", ru: "Безжировая масса", hi: "लीन बॉडी मास" },
  { slug: "waist-hip", ar: "نسبة الخصر إلى الورك (WHR)", en: "Waist-to-Hip Ratio", fr: "Ratio taille/hanches", es: "Índice cintura/cadera", de: "Taillen-Hüft-Verhältnis", it: "Rapporto vita/fianchi", pt: "Relação cintura/quadril", zh: "腰臀比 (WHR)", ja: "ウエスト・ヒップ比", ko: "허리-엉덩이 비율", tr: "Bel/Kalça Oranı", ru: "Соотношение талии и бёдер", hi: "कमर-कूल्हा अनुपात" },
  { slug: "waist-height", ar: "نسبة الخصر إلى الطول (WHtR)", en: "Waist-to-Height Ratio", fr: "Ratio taille/hauteur", es: "Índice cintura/altura", de: "Taillen-Größen-Verhältnis", it: "Rapporto vita/altezza", pt: "Relação cintura/altura", zh: "腰高比 (WHtR)", ja: "ウエスト・身長比", ko: "허리-신장 비율", tr: "Bel/Boy Oranı", ru: "Соотношение талии и роста", hi: "कमर-ऊँचाई अनुपात" },
  { slug: "protein-intake", ar: "احتياج البروتين اليومي", en: "Daily Protein Calculator", fr: "Protéines quotidiennes", es: "Proteínas diarias", de: "Tägliches Protein", it: "Fabbisogno proteico", pt: "Proteína diária", zh: "每日蛋白质需求", ja: "タンパク質摂取量", ko: "일일 단백질 권장량", tr: "Günlük Protein", ru: "Норма белка", hi: "दैनिक प्रोटीन" },
  { slug: "fiber-intake", ar: "احتياج الألياف اليومي", en: "Daily Fiber Calculator", fr: "Fibres quotidiennes", es: "Fibra diaria", de: "Tägliche Ballaststoffe", it: "Fibre giornaliere", pt: "Fibra diária", zh: "每日膳食纤维", ja: "食物繊維摂取量", ko: "일일 식이섬유", tr: "Günlük Lif", ru: "Норма клетчатки", hi: "दैनिक फाइबर" },
  { slug: "weight-eta", ar: "تقدير مدة الوصول للوزن المستهدف", en: "Target Weight ETA", fr: "Durée poids cible", es: "Tiempo peso objetivo", de: "Dauer Zielgewicht", it: "Tempo peso obiettivo", pt: "Tempo para peso alvo", zh: "目标体重预计时间", ja: "目標体重までの期間", ko: "목표 체중 예상 기간", tr: "Hedef Kilo Süresi", ru: "Срок до цели", hi: "लक्ष्य वज़न समय" },
  { slug: "burn-calories", ar: "حاسبة حرق السعرات بالتمارين", en: "Exercise Calories Burned", fr: "Calories brûlées", es: "Calorías quemadas", de: "Kalorienverbrauch Sport", it: "Calorie bruciate", pt: "Calorias queimadas", zh: "运动消耗热量", ja: "運動消費カロリー", ko: "운동 소모 칼로리", tr: "Yakılan Kalori", ru: "Сожжённые калории", hi: "बर्न की गई कैलोरी" },
  { slug: "carb-cycling", ar: "حاسبة تدوير الكربوهيدرات", en: "Carb Cycling Calculator", fr: "Cycle des glucides", es: "Ciclado de carbohidratos", de: "Carb Cycling", it: "Carb Cycling", pt: "Ciclo de carboidratos", zh: "碳水循环计算", ja: "カーボサイクリング", ko: "탄수화물 사이클링", tr: "Karbonhidrat Döngüsü", ru: "Углеводное чередование", hi: "कार्ब साइक्लिंग" },
  { slug: "intermittent-fasting", ar: "حاسبة نوافذ الصيام المتقطع", en: "Intermittent Fasting Window", fr: "Jeûne intermittent", es: "Ayuno intermitente", de: "Intervallfasten", it: "Digiuno intermittente", pt: "Jejum intermitente", zh: "间歇性断食窗口", ja: "断続的断食時間", ko: "간헐적 단식 시간", tr: "Aralıklı Oruç", ru: "Интервальное голодание", hi: "इंटरमिटेंट फास्टिंग" },
  { slug: "meal-split", ar: "توزيع السعرات على الوجبات", en: "Meal Calorie Split", fr: "Répartition des repas", es: "Reparto de comidas", de: "Mahlzeitenverteilung", it: "Divisione pasti", pt: "Divisão das refeições", zh: "餐食热量分配", ja: "食事別カロリー配分", ko: "식사별 칼로리 분배", tr: "Öğün Dağılımı", ru: "Распределение по приёмам", hi: "भोजन कैलोरी विभाजन" }
];

function getToolTitle(tool, locale) {
  if (tool[locale]) return tool[locale];
  const lbl = window.I18N_LABELS[locale] || window.I18N_LABELS.en;
  return locale === "ar" ? tool.ar : `${tool.en} — ${lbl.name}`;
}

function getFoodName(food, locale) {
  return food.name[locale] || (locale === "ar" ? food.name.ar : food.name.en);
}

function buildBmiAnalysisHtml(weightKg, heightCm, locale) {
  const lbl = window.I18N_LABELS[locale] || window.I18N_LABELS.en;
  const hm = heightCm / 100;
  const bmi = weightKg / (hm * hm);
  const minW = 18.5 * hm * hm;
  const maxW = 24.9 * hm * hm;

  let cat = lbl.normal;
  if (bmi < 18.5) cat = lbl.underweight;
  else if (bmi >= 25 && bmi < 30) cat = lbl.overweight;
  else if (bmi >= 30) cat = lbl.obese;

  let diffText = lbl.withinRange;
  let diffVal = "0.0 kg";
  if (weightKg < minW) {
    diffVal = `${(minW - weightKg).toFixed(1)} kg`;
    diffText = lbl.belowRange;
  } else if (weightKg > maxW) {
    diffVal = `${(weightKg - maxW).toFixed(1)} kg`;
    diffText = lbl.aboveRange;
  }

  const clamped = Math.max(12, Math.min(40, bmi));
  const pct = ((clamped - 12) / (40 - 12)) * 100;

  return `
    <div class="bmi-panel">
      <div class="bmi-badge">BMI ${bmi.toFixed(1)} — ${cat}</div>
      <div class="bmi-track">
        <span class="bmi-seg-under"></span>
        <span class="bmi-seg-norm"></span>
        <span class="bmi-seg-over"></span>
        <span class="bmi-seg-obese"></span>
        <span class="bmi-marker" style="left:${pct.toFixed(1)}%"></span>
      </div>
      <div class="bmi-legend">
        <span><i style="background:#38bdf8"></i>${lbl.underweight} &lt;18.5</span>
        <span><i style="background:#22c55e"></i>${lbl.normal} 18.5–24.9</span>
        <span><i style="background:#f59e0b"></i>${lbl.overweight} 25.0–29.9</span>
        <span><i style="background:#f43f5e"></i>${lbl.obese} ≥30.0</span>
      </div>
      <div class="bmi-kpis">
        <div class="bmi-kpi">
          <small>${lbl.healthyRange}</small>
          <strong>${minW.toFixed(1)} – ${maxW.toFixed(1)} kg</strong>
          <small>BMI 18.5 – 24.9</small>
        </div>
        <div class="bmi-kpi">
          <small>${lbl.diffToRange}</small>
          <strong>${diffVal}</strong>
          <small>${diffText}</small>
        </div>
      </div>
    </div>
  `;
}

function computeTool(slug, inputs, locale = "en") {
  const w = +inputs.weight || 70;
  const h = +inputs.height || 170;
  const age = +inputs.age || 30;
  const sex = inputs.sex || "male";
  const act = +inputs.activity || 1.375;
  const hm = h / 100;

  const bmr = sex === "male"
    ? 10 * w + 6.25 * h - 5 * age + 5
    : 10 * w + 6.25 * h - 5 * age - 161;
  const tdee = bmr * act;

  switch (slug) {
    case "bmi": {
      const bmi = w / (hm * hm);
      return `BMI: ${bmi.toFixed(1)}`;
    }
    case "ideal-weight": {
      const base = sex === "male" ? 50 : 45.5;
      const ideal = base + 2.3 * Math.max(0, (h / 2.54) - 60);
      return locale === "ar" ? `الوزن المثالي: ${ideal.toFixed(1)} كجم` : `Ideal Weight: ${ideal.toFixed(1)} kg`;
    }
    case "bmr":
      return locale === "ar" ? `معدل الأيض الأساسي (BMR): ${Math.round(bmr)} سعرة/يوم` : `BMR: ${Math.round(bmr)} kcal/day`;
    case "tdee":
      return locale === "ar" ? `إجمالي السعرات اليومية (TDEE): ${Math.round(tdee)} سعرة/يوم` : `TDEE: ${Math.round(tdee)} kcal/day`;
    case "water": {
      const mins = +inputs.exerciseMin || 30;
      const liters = (w * 0.033) + (mins / 30) * 0.35;
      return locale === "ar" ? `احتياج الماء: ${liters.toFixed(2)} لتر/يوم` : `Water: ${liters.toFixed(2)} L/day`;
    }
    case "food-calories": {
      const grams = +inputs.grams || 150;
      const item = window.FOOD_DB[+inputs.foodIdx || 0] || window.FOOD_DB[0];
      const factor = grams / 100;
      const name = getFoodName(item, locale);
      return `${name} (${grams}g): ${Math.round(item.kcal * factor)} kcal | P ${(item.p * factor).toFixed(1)}g | C ${(item.c * factor).toFixed(1)}g | F ${(item.f * factor).toFixed(1)}g`;
    }
    case "calorie-deficit":
      return locale === "ar" ? `عجز (-500): ${Math.round(tdee - 500)} سعرة/يوم` : `Deficit (-500): ${Math.round(tdee - 500)} kcal/day`;
    case "calorie-surplus":
      return locale === "ar" ? `فائض (+350): ${Math.round(tdee + 350)} سعرة/يوم` : `Surplus (+350): ${Math.round(tdee + 350)} kcal/day`;
    case "macros": {
      const p = Math.round((tdee * 0.30) / 4);
      const c = Math.round((tdee * 0.40) / 4);
      const f = Math.round((tdee * 0.30) / 9);
      return locale === "ar" ? `بروتين: ${p}غ | كارب: ${c}غ | دهون: ${f}غ` : `Protein: ${p}g | Carbs: ${c}g | Fat: ${f}g`;
    }
    case "waist-hip": {
      const waist = +inputs.waist || 80;
      const hip = +inputs.hip || 98;
      return `WHR: ${(waist / hip).toFixed(2)}`;
    }
    case "waist-height": {
      const waist = +inputs.waist || 80;
      return `WHtR: ${(waist / h).toFixed(2)}`;
    }
    case "protein-intake":
      return locale === "ar" ? `بروتين يومي: ${(w * 1.6).toFixed(0)}–${(w * 2.0).toFixed(0)} غ/يوم` : `Protein: ${(w * 1.6).toFixed(0)}–${(w * 2.0).toFixed(0)} g/day`;
    case "fiber-intake":
      return locale === "ar" ? `ألياف يومية: ${sex === "male" ? "30–38غ" : "21–25غ"}/يوم` : `Fiber: ${sex === "male" ? "30–38g" : "21–25g"}/day`;
    case "weight-eta": {
      const target = +inputs.targetWeight || Math.max(45, w - 5);
      const diff = Math.abs(w - target);
      const weeks = Math.ceil(diff / 0.5);
      return locale === "ar" ? `المدة التقديرية (~0.5 كجم/أسبوع): ${weeks} أسبوع` : `Estimated time (~0.5 kg/week): ${weeks} weeks`;
    }
    case "burn-calories": {
      const met = +inputs.met || 6;
      const mins = +inputs.exerciseMin || 30;
      const burned = Math.round((met * 3.5 * w / 200) * mins);
      return locale === "ar" ? `السعرات المحروقة: ${burned} سعرة` : `Burned: ${burned} kcal`;
    }
    case "intermittent-fasting":
      return locale === "ar" ? "نظام 16:8 — صيام 16 ساعة | نافذة أكل 8 ساعات" : "16:8 Window -> Fast: 16h | Eat: 8h";
    case "meal-split": {
      const meals = +inputs.meals || 4;
      const perMeal = Math.round(tdee / meals);
      return locale === "ar" ? `لكل وجبة (${meals}): ~${perMeal} سعرة` : `Per meal (${meals}): ~${perMeal} kcal`;
    }
    default:
      return `TDEE: ${Math.round(tdee)} kcal/day | BMR: ${Math.round(bmr)} kcal/day`;
  }
}