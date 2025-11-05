import React, { useEffect, useState } from 'react'
import { ethers } from 'ethers'
import seaDropAbi from '../contract/iSeaDropAbi.json'

const SEADROP = import.meta.env.VITE_SEADROP_ADDRESS
const NFT = import.meta.env.VITE_NFT_CONTRACT_ADDRESS

export default function MintSeaDropPublic() {
  const [qty, setQty] = useState(1)
  const [status, setStatus] = useState('')
  const [pricePer, setPricePer] = useState(null as null | bigint)

  useEffect(()=>{ fetchPrice().catch(e=>setStatus('Error fetch price: '+String(e))) }, [])

  async function fetchPrice() {
    try {
      const provider = new ethers.JsonRpcProvider('https://mainnet.base.org')
      const seaDrop = new ethers.Contract(SEADROP, seaDropAbi, provider)
      const pd = await seaDrop.getPublicDrop(NFT)
      const p = BigInt(pd.mintPrice.toString())
      setPricePer(p)
    } catch(e){ console.error(e); setStatus('Gagal ambil harga public drop') }
  }

  async function mintPublic() {
    try {
      setStatus('Connecting wallet...')
      if(!(window as any).ethereum) throw new Error('MetaMask not found')
      const provider = new ethers.BrowserProvider(window.ethereum)
      await provider.send('eth_requestAccounts', [])
      const signer = await provider.getSigner()
      const seaDrop = new ethers.Contract(SEADROP, seaDropAbi, signer)

      let price = pricePer
      if(price === null){
        const pd = await seaDrop.getPublicDrop(NFT)
        price = BigInt(pd.mintPrice.toString())
      }
      const total = price * BigInt(qty)
      setStatus('Sending transaction — total wei: '+String(total))
      const tx = await seaDrop.mintPublic(NFT, ethers.ZeroAddress, ethers.ZeroAddress, qty, { value: total })
      setStatus('Tx sent: '+tx.hash)
      await tx.wait()
      setStatus('Mint success: '+tx.hash)
    } catch(e:any){ setStatus('Error: '+(e?.message||String(e))) }
  }

  return (
    <div className='bg-white p-6 rounded-xl shadow w-96 text-center'>
      <div className='mb-3'>
        <label>Quantity:</label>
        <input type='number' min={1} value={qty} onChange={e=>setQty(Number(e.target.value))} className='ml-2 w-20 p-1 border rounded' />
      </div>
      <div className='flex gap-2 justify-center mb-3'>
        <button onClick={mintPublic} className='px-4 py-2 bg-indigo-600 text-white rounded-lg'>Mint Public</button>
      </div>
      <div className='text-sm text-gray-700'>Price per mint: {pricePer ? String(pricePer)+' wei' : 'loading...'}</div>
      <div className='text-sm text-red-500 mt-2'>{status}</div>
    </div>
  )
}
