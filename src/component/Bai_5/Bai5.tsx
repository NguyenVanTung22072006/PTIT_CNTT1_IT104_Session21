import React from 'react'

export default function Bai5() {
  return (
    <div className="flex items-center justify-center">
      <div className="relative w-[300px] h-[200px] bg-sky-200 rounded-lg p-4">
        <p className="text-sky-800">Relative parent</p>
        <div className="absolute bottom-4 left-4 bg-sky-500 text-white px-4 py-2 ">
          Absolute child
        </div>
      </div>
    </div>
  );
}

  