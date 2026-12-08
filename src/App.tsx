import { useState } from "react";
import "./App.css";

type InputKey =
  | "currentVitaminD"
  | "supplement"
  | "creatinine"
  | "albumin"
  | "weight";

const fields: { key: InputKey; label: string; detail: string }[] = [
  { key: "currentVitaminD", label: "Current vitamin D level", detail: "" },
  { key: "supplement", label: "Vitamin D2 supplement", detail: "IU/week" },
  { key: "creatinine", label: "Serum creatinine", detail: "" },
  { key: "albumin", label: "Serum albumin", detail: "" },
  { key: "weight", label: "Weight", detail: "" },
];

function App() {
  const [values, setValues] = useState<Record<InputKey, string>>({
    currentVitaminD: "",
    supplement: "",
    creatinine: "",
    albumin: "",
    weight: "",
  });

  const formulaValuesProvided = [
    values.supplement,
    values.creatinine,
    values.albumin,
    values.weight,
  ].every((value) => value.trim() !== "");
  const estimatedIncrease = formulaValuesProvided
    ? 30.326 +
      0.00041 * Number(values.supplement) +
      5.386 * Number(values.creatinine) -
      4.081 * Number(values.albumin) -
      0.186 * Number(values.weight)
    : null;
  const currentVitaminD =
    values.currentVitaminD.trim() === ""
      ? null
      : Number(values.currentVitaminD);
  const projectedLevel =
    estimatedIncrease !== null && currentVitaminD !== null
      ? currentVitaminD + estimatedIncrease
      : null;
  const isBelowThreshold =
    projectedLevel !== null &&
    Number.isFinite(projectedLevel) &&
    projectedLevel < 30;

  const supplementSteps = [20000, 40000, 60000, 80000];

  const recommendedSupplement =
    currentVitaminD !== null &&
    values.creatinine.trim() !== "" &&
    values.albumin.trim() !== "" &&
    values.weight.trim() !== ""
      ? supplementSteps.find((supplement) => {
          const increase =
            30.326 +
            0.00041 * supplement +
            5.386 * Number(values.creatinine) -
            4.081 * Number(values.albumin) -
            0.186 * Number(values.weight);

          return currentVitaminD + increase >= 30;
        })
      : null;
  const recommendedIncrease =
    recommendedSupplement !== undefined && recommendedSupplement !== null
      ? 30.326 +
        0.00041 * recommendedSupplement +
        5.386 * Number(values.creatinine) -
        4.081 * Number(values.albumin) -
        0.186 * Number(values.weight)
      : null;

  const recommendedProjectedLevel =
    currentVitaminD !== null && recommendedIncrease !== null
      ? currentVitaminD + recommendedIncrease
      : null;
  return (
    <main className="page">
      <section className="calculator" aria-labelledby="page-title">
        <div className="eyebrow">VITAMIN D ESTIMATOR</div>
        <h2 id="page-title">Formula for Estimating Vitamin D Levels</h2>
        <section className="formula-guide" aria-label="คำอธิบายตัวแปรและสูตร">
          <h3>คำอธิบายตัวแปร</h3>
          <dl className="formula-variables">
            <div>
              <dt>VD2</dt>
              <dd>Vitamin D2 supplement (IU/week)</dd>
            </div>
            <div>
              <dt>Cr</dt>
              <dd>Serum creatinine</dd>
            </div>
            <div>
              <dt>Alb</dt>
              <dd>Serum albumin</dd>
            </div>
            <div>
              <dt>W</dt>
              <dd>Weight</dd>
            </div>
          </dl>
          <p className="formula-equation">
            ระดับวิตามิน D ที่เพิ่มขึ้น = 30.326 + (0.00041 × VD2) + (5.386 × Cr) −
            (4.081 × Alb) − (0.186 × W)
          </p>
        </section>

        <div className="input-grid">
          {fields.map(({ key, label, detail }, index) => (
            <label
              className={key === "currentVitaminD" ? "field field-full-row" : "field"}
              htmlFor={key}
              key={key}
            >
              <span className="field-heading">
                <span className="field-number">0{index + 1}</span>
                <span>{label}</span>
              </span>
              <span className="input-wrap">
                <input
                  id={key}
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  value={values[key]}
                  onChange={(event) =>
                    setValues((current) => ({
                      ...current,
                      [key]: event.target.value,
                    }))
                  }
                  placeholder="กรอกค่า"
                  aria-label={`${label}${detail ? ` (${detail})` : ""}`}
                />
                {detail && <span className="unit">{detail}</span>}
              </span>
            </label>
          ))}
        </div>

        <section className="result" aria-live="polite" aria-label="ผลการคำนวณ">
          <div className="result-summary">
            <div className="result-label">ระดับวิตามิน D รวมโดยประมาณ</div>
            <output className="result-value">
              {projectedLevel === null || !Number.isFinite(projectedLevel)
                ? "—"
                : projectedLevel.toFixed(2)}
            </output>
          </div>
          <div className="result-hint">
            {projectedLevel === null ||
            currentVitaminD === null ||
            estimatedIncrease === null
              ? "กรอกระดับวิตามิน D เดิมและข้อมูลอีก 4 ค่าเพื่อดูระดับรวม"
              : `${currentVitaminD.toFixed(2)} (ค่าเดิม) + ${estimatedIncrease.toFixed(2)} (ค่าที่เพิ่ม)`}
          </div>
          <div className="result-increase">
            <span>ค่าที่คาดว่าจะเพิ่มจากสูตร</span>
            <output>
              {estimatedIncrease === null || !Number.isFinite(estimatedIncrease)
                ? "—"
                : estimatedIncrease.toFixed(2)}
            </output>
          </div>
        </section>

        {isBelowThreshold && (
          <aside className="threshold-warning" role="status">
            <p>
              ค่าประมาณระดับวิตามิน D รวมต่ำกว่า 30
              ควรปรึกษาบุคลากรทางการแพทย์ก่อนปรับอาหารเสริม
            </p>

            {recommendedSupplement ? (
              <>
                <p>
                  Vitamin D2 supplement ขั้นต่ำที่ทำให้ค่าคาดการณ์ ≥ 30 คือ{" "}
                  <strong>
                    {recommendedSupplement.toLocaleString()} IU/week
                  </strong>
                </p>

                <p>
                  {currentVitaminD?.toFixed(2)} (ค่าเดิม) +{" "}
                  {recommendedIncrease?.toFixed(2)} (ค่าที่เพิ่ม) ={" "}
                  {recommendedProjectedLevel?.toFixed(2)}
                </p>
              </>
            ) : (
              <p>แม้ใช้ 80,000 IU/week แล้ว ค่าคาดการณ์ยังไม่ถึง 30</p>
            )}
          </aside>
        )}
      </section>
    </main>
  );
}

export default App;
