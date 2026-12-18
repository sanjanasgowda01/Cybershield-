import './tailwind.css';
import './globals.css';
import { CyberShieldProvider } from '../src/context/CyberShieldContext';
import Navbar from '../src/components/Navbar';
import Footer from '../src/components/Footer';
import { AuthProvider } from '../src/context/AuthContext';

export const metadata = { title: 'CyberShield | Safer accounts start here', description: 'Simple, practical guidance to protect your accounts and recover access.' };

export default function RootLayout({ children }) {
  return <html lang="en"><body><AuthProvider><CyberShieldProvider><Navbar /><main>{children}</main><Footer /></CyberShieldProvider></AuthProvider></body></html>;
}
