import React from 'react'

export default function Bai8() {
  return (
    <div className="space-y-8 p-6">
      <div className="flex justify-start space-x-2">
        <div className="px-3 py-1 bg-blue-500 text-white rounded">01</div>
        <div className="px-3 py-1 bg-blue-500 text-white rounded">02</div>
        <div className="px-3 py-1 bg-blue-500 text-white rounded">03</div>
      </div>

      <div className="flex justify-end space-x-2">
        <div className="px-3 py-1 bg-blue-500 text-white rounded">01</div>
        <div className="px-3 py-1 bg-blue-500 text-white rounded">02</div>
        <div className="px-3 py-1 bg-blue-500 text-white rounded">03</div>
      </div>

      <div className="flex justify-center space-x-2">
        <div className="px-3 py-1 bg-blue-500 text-white rounded">01</div>
        <div className="px-3 py-1 bg-blue-500 text-white rounded">02</div>
        <div className="px-3 py-1 bg-blue-500 text-white rounded">03</div>
      </div>

      <div className="flex justify-between">
        <div className="px-3 py-1 bg-blue-500 text-white rounded">01</div>
        <div className="px-3 py-1 bg-blue-500 text-white rounded">02</div>
        <div className="px-3 py-1 bg-blue-500 text-white rounded">03</div>
      </div>

      <div className="flex justify-around">
        <div className="px-3 py-1 bg-blue-500 text-white rounded">01</div>
        <div className="px-3 py-1 bg-blue-500 text-white rounded">02</div>
        <div className="px-3 py-1 bg-blue-500 text-white rounded">03</div>
      </div>

      <div className="flex justify-evenly">
        <div className="px-3 py-1 bg-blue-500 text-white rounded">01</div>
        <div className="px-3 py-1 bg-blue-500 text-white rounded">02</div>
        <div className="px-3 py-1 bg-blue-500 text-white rounded">03</div>
      </div>
    </div>
  );
}

