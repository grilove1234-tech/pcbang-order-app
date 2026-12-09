import React from 'react';
import {createRoot} from 'react-dom/client';
import {createApp} from './app.js';
import './style.css';
const base=(import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:3001' : '')).replace(/\/$/,'');
const api=async(path,method='GET',body)=>{
 const r=await fetch(base+path,{method,headers:{'Content-Type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});
 const data=await r.json(); if(!r.ok)throw Error(data.error||'요청에 실패했습니다.');return data;
};
createRoot(document.getElementById('root')).render(React.createElement(createApp(React,api)));
