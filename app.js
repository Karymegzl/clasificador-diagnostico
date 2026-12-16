const MODELO = {
  "columnas": [
    "radius_mean",
    "perimeter_mean",
    "smoothness_mean",
    "compactness_mean",
    "concave points_mean",
    "symmetry_mean",
    "fractal_dimension_mean",
    "radius_se",
    "texture_se",
    "perimeter_se",
    "area_se",
    "smoothness_se",
    "compactness_se",
    "concavity_se",
    "concave points_se",
    "symmetry_se",
    "fractal_dimension_se",
    "radius_worst",
    "texture_worst",
    "perimeter_worst",
    "area_worst",
    "smoothness_worst",
    "compactness_worst",
    "concavity_worst",
    "concave points_worst",
    "symmetry_worst",
    "fractal_dimension_worst"
  ],
  "medias": [
    14.166076923076924,
    92.21586813186812,
    0.09599294505494504,
    0.10383485714285715,
    0.0490145978021978,
    0.18149714285714286,
    0.06271481318681318,
    0.4111872527472527,
    1.217881978021978,
    2.9115687912087918,
    41.27910329670329,
    0.006895252747252748,
    0.025323432967032967,
    0.03201755076923077,
    0.011690617582417583,
    0.0204266989010989,
    0.003766038021978022,
    16.351514285714288,
    25.90487912087912,
    107.86048351648353,
    890.5692307692308,
    0.13208303296703297,
    0.25552947252747255,
    0.27516636703296704,
    0.11549070549450549,
    0.2913637362637363,
    0.0841236923076923
  ],
  "escalas": [
    3.575145842966192,
    24.6899414867669,
    0.014293957445666316,
    0.05385095918959042,
    0.03964233748792279,
    0.02761585252202172,
    0.006962934577614083,
    0.2898637344353451,
    0.5517048705229317,
    2.120784564278267,
    48.33097570059751,
    0.002851470755239646,
    0.017604664703992863,
    0.03169439851379008,
    0.0062823507239402,
    0.008301452158911843,
    0.0026291028502456334,
    4.895648476314663,
    6.072847254508961,
    34.13844252141843,
    581.7058880535004,
    0.023455373508121897,
    0.15822586358561638,
    0.21183314368274303,
    0.06677035672401135,
    0.06297407475727483,
    0.018148675899809178
  ],
  "pesos": [
    0.47782221385890533,
    0.48534940800377513,
    0.30816092445411636,
    -0.32061847104233987,
    1.139601359716705,
    -0.17640636207048718,
    -0.11702088044661729,
    1.2642786706097633,
    -0.4628208405958017,
    0.7924560811444276,
    0.9510613496185056,
    0.2979366307218663,
    -0.8562912433958627,
    0.02981642682109004,
    0.5297522324391866,
    -0.24061830933184417,
    -0.5762468058373185,
    0.9254300437822808,
    1.853173523078844,
    0.7783253927741272,
    0.9276940064668586,
    0.3611530650338104,
    -0.15667098338536192,
    1.0594702810071872,
    0.6993857966833366,
    0.9858379769052724,
    0.0906661350100666
  ],
  "intercepto": -0.31061448688391524,
  "clases": [
    "B",
    "M"
  ]
};

const grupos = {
  mean: [
    'radius_mean', 'perimeter_mean', 'smoothness_mean', 'compactness_mean',
    'concave points_mean', 'symmetry_mean', 'fractal_dimension_mean'
  ],
  se: [
    'radius_se', 'texture_se', 'perimeter_se', 'area_se', 'smoothness_se',
    'compactness_se', 'concavity_se', 'concave points_se', 'symmetry_se',
    'fractal_dimension_se'
  ],
  worst: [
    'radius_worst', 'texture_worst', 'perimeter_worst', 'area_worst',
    'smoothness_worst', 'compactness_worst', 'concavity_worst',
    'concave points_worst', 'symmetry_worst', 'fractal_dimension_worst'
  ]
};

const ejemplos = {
  B: {
    radius_mean: 13.54, perimeter_mean: 87.46, smoothness_mean: 0.09779, compactness_mean: 0.08129,
    'concave points_mean': 0.04781, symmetry_mean: 0.1885, fractal_dimension_mean: 0.05766,
    radius_se: 0.2699, texture_se: 0.7886, perimeter_se: 2.058, area_se: 23.56, smoothness_se: 0.008462,
    compactness_se: 0.0146, concavity_se: 0.02387, 'concave points_se': 0.01315, symmetry_se: 0.0198,
    fractal_dimension_se: 0.0023, radius_worst: 15.11, texture_worst: 19.26, perimeter_worst: 99.7,
    area_worst: 711.2, smoothness_worst: 0.144, compactness_worst: 0.1773, concavity_worst: 0.239,
    'concave points_worst': 0.1288, symmetry_worst: 0.2977, fractal_dimension_worst: 0.07259
  },
  M: {
    radius_mean: 17.99, perimeter_mean: 122.8, smoothness_mean: 0.1184, compactness_mean: 0.2776,
    'concave points_mean': 0.1471, symmetry_mean: 0.2419, fractal_dimension_mean: 0.07871,
    radius_se: 1.095, texture_se: 0.9053, perimeter_se: 8.589, area_se: 153.4, smoothness_se: 0.006399,
    compactness_se: 0.04904, concavity_se: 0.05373, 'concave points_se': 0.01587, symmetry_se: 0.03003,
    fractal_dimension_se: 0.006193, radius_worst: 25.38, texture_worst: 17.33, perimeter_worst: 184.6,
    area_worst: 2019.0, smoothness_worst: 0.1622, compactness_worst: 0.6656, concavity_worst: 0.7119,
    'concave points_worst': 0.2654, symmetry_worst: 0.4601, fractal_dimension_worst: 0.1189
  }
};

function renderizarCampos() {
  Object.entries(grupos).forEach(([grupo, cols]) => {
    const contenedor = document.getElementById(`grupo-${grupo}`);
    cols.forEach(col => {
      const div = document.createElement('div');
      div.className = 'field';
      div.innerHTML = `
        <label for="${col}">${ETIQUETAS[col] || col}</label>
        <input type="number" step="any" id="${col}" name="${col}" required />
      `;
      contenedor.appendChild(div);
    });
  });
}

function cargarEjemplo(tipo) {
  const datos = ejemplos[tipo];
  Object.entries(datos).forEach(([col, val]) => {
    const input = document.getElementById(col);
    if (input) input.value = val;
  });
}

function limpiarFormulario() {
  document.getElementById('form-diagnostico').reset();
  document.getElementById('resultado').className = 'result-box';
}
// Etiquetas en español para mostrar al usuario (las claves internas no cambian)
const ETIQUETAS = {
  "radius_mean": "Radio promedio",
  "perimeter_mean": "Perímetro promedio",
  "smoothness_mean": "Suavidad promedio",
  "compactness_mean": "Compacidad promedio",
  "concave points_mean": "Puntos cóncavos promedio",
  "symmetry_mean": "Simetría promedio",
  "fractal_dimension_mean": "Dimensión fractal promedio",
  "radius_se": "Error estándar del radio",
  "texture_se": "Error estándar de la textura",
  "perimeter_se": "Error estándar del perímetro",
  "area_se": "Error estándar del área",
  "smoothness_se": "Error estándar de la suavidad",
  "compactness_se": "Error estándar de la compacidad",
  "concavity_se": "Error estándar de la concavidad",
  "concave points_se": "Error estándar de los puntos cóncavos",
  "symmetry_se": "Error estándar de la simetría",
  "fractal_dimension_se": "Error estándar de la dimensión fractal",
  "radius_worst": "Peor valor del radio",
  "texture_worst": "Peor valor de la textura",
  "perimeter_worst": "Peor valor del perímetro",
  "area_worst": "Peor valor del área",
  "smoothness_worst": "Peor valor de la suavidad",
  "compactness_worst": "Peor valor de la compacidad",
  "concavity_worst": "Peor valor de la concavidad",
  "concave points_worst": "Peor valor de los puntos cóncavos",
  "symmetry_worst": "Peor valor de la simetría",
  "fractal_dimension_worst": "Peor valor de la dimensión fractal"
};


function predecirLogisticRegression(valoresUsuario) {
  let z = MODELO.intercepto;

  for (let i = 0; i < MODELO.columnas.length; i++) {
    const col = MODELO.columnas[i];
    const x = valoresUsuario[col];
    const xEscalado = (x - MODELO.medias[i]) / MODELO.escalas[i];
    z += xEscalado * MODELO.pesos[i];
  }

  const probClase1 = 1 / (1 + Math.exp(-z));
  const probClase0 = 1 - probClase1;

  const idxM = MODELO.clases.indexOf("M");
  const probM = idxM === 1 ? probClase1 : probClase0;
  const probB = 1 - probM;

  return {
    clase: probM >= 0.5 ? "M" : "B",
    probBenigno: (probB * 100).toFixed(2),
    probMaligno: (probM * 100).toFixed(2)
  };
}

document.getElementById('btn-b').addEventListener('click', () => cargarEjemplo('B'));
document.getElementById('btn-m').addEventListener('click', () => cargarEjemplo('M'));
document.getElementById('btn-clear').addEventListener('click', limpiarFormulario);

document.getElementById('form-diagnostico').addEventListener('submit', (e) => {
  e.preventDefault();

  const valores = {};
  MODELO.columnas.forEach(col => {
    valores[col] = parseFloat(document.getElementById(col).value);
  });

  const res = predecirLogisticRegression(valores);
  const box = document.getElementById('resultado');
  box.className = 'result-box ' + (res.clase === 'M' ? 'malign' : 'benign');

  document.getElementById('res-titulo').textContent =
    res.clase === 'M' ? 'Resultado: Maligno (M)' : 'Resultado: Benigno (B)';
  document.getElementById('res-detalle').textContent =
    res.clase === 'M'
      ? 'El modelo detecta patrones asociados a un diagnóstico maligno.'
      : 'El modelo detecta patrones asociados a un diagnóstico benigno.';
  document.getElementById('prob-b').textContent = `Probabilidad Benigno (B): ${res.probBenigno}%`;
  document.getElementById('prob-m').textContent = `Probabilidad Maligno (M): ${res.probMaligno}%`;
});

renderizarCampos();
cargarEjemplo('B');
