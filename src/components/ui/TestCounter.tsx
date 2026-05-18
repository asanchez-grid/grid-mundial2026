import { useState } from 'react';

export default function TestCounter() {
  const [count, setCount] = useState(0);

  return (
    <button
      type="button"
      onClick={() => setCount((value) => value + 1)}
      className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
    >
      React works — clicks: {count}
    </button>
  );
}
