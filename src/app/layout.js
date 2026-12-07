import 'bootstrap/dist/css/bootstrap.min.css';
import './globals.css';

export const metadata = {
  title: 'NYRCC Quiz Competition | Battle of Minds',
  description: 'Official quiz competition home page hosted by NYRCC',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}