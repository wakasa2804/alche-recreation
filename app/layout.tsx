import './globals.css';
import type {Metadata} from 'next';
export const metadata:Metadata={title:'VOID — Worlds beyond',description:'An independent immersive digital studio concept.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}