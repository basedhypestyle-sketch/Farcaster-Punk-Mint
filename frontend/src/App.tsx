import React from 'react';
import MintSeaDropPublic from './components/MintSeaDropPublic';
export default function App(){
  return (
    <main className='min-h-screen flex flex-col items-center justify-center p-10 bg-slate-50'>
      <h1 className='text-3xl font-bold mb-6'>Farcaster Punks — Public Mint (Base)</h1>
      <MintSeaDropPublic />
    </main>
  )
}
