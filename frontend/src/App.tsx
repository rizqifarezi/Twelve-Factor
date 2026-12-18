import { FormEvent, useState } from 'react';
import './App.css';

type Operation = 'add' | 'subtract' | 'multiply' | 'divide';

interface CalculateResponse {
  a: number;
  b: number;
  operation: Operation;
  result: number;
}

interface ErrorResponse {
  error: string;
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const OPERATION_SYMBOLS: Record<Operation, string> = {
  add: '+',
  subtract: '-',
  multiply: '×',
  divide: '÷',
};

function App() {
  const [a, setA] = useState<string>('');
  const [b, setB] = useState<string>('');
  const [operation, setOperation] = useState<Operation>('add');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [calcResult, setCalcResult] = useState<CalculateResponse | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setCalcResult(null);

    if (a.trim() === '' || b.trim() === '') {
      setError('Mohon isi kedua angka terlebih dahulu.');
      return;
    }

    const numA = Number(a);
    const numB = Number(b);

    if (!Number.isFinite(numA) || !Number.isFinite(numB)) {
      setError('Input harus berupa angka yang valid.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/calculate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          a: numA,
          b: numB,
          operation,
        }),
      });

      const data = (await response.json()) as CalculateResponse | ErrorResponse;

      if (!response.ok) {
        const errData = data as ErrorResponse;
        setError(errData.error || 'Terjadi kesalahan saat menghitung.');
        return;
      }

      setCalcResult(data as CalculateResponse);
    } catch {
      setError('Gagal terhubung ke server. Pastikan backend sedang berjalan.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container">
      <section className="card">
        <h1 className="title">Kalkulator Sederhana</h1>
        <p className="subtitle">Twelve-Factor App (Codebase, Dependencies, Config)</p>

        <form onSubmit={handleSubmit} className="calc-form" noValidate>
          <div className="field">
            <label htmlFor="input-a">Angka Pertama</label>
            <input
              id="input-a"
              type="number"
              step="any"
              value={a}
              onChange={(e) => setA(e.target.value)}
              placeholder="Masukkan angka pertama"
              disabled={loading}
            />
          </div>

          <div className="field">
            <label htmlFor="operation">Operasi</label>
            <select
              id="operation"
              value={operation}
              onChange={(e) => setOperation(e.target.value as Operation)}
              disabled={loading}
            >
              <option value="add">+ (Tambah)</option>
              <option value="subtract">- (Kurang)</option>
              <option value="multiply">× (Kali)</option>
              <option value="divide">÷ (Bagi)</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="input-b">Angka Kedua</label>
            <input
              id="input-b"
              type="number"
              step="any"
              value={b}
              onChange={(e) => setB(e.target.value)}
              placeholder="Masukkan angka kedua"
              disabled={loading}
            />
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Menghitung...' : 'Hitung'}
          </button>
        </form>

        {error && (
          <div className="alert error-box" role="alert">
            {error}
          </div>
        )}

        {calcResult && (
          <div className="alert result-box" aria-live="polite">
            <span className="result-expression">
              {calcResult.a} {OPERATION_SYMBOLS[calcResult.operation]} {calcResult.b} =
            </span>
            <strong className="result-value">{calcResult.result}</strong>
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
