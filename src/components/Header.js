import { Link } from 'react-router-dom';

function Header() {
  return (
    <header style={{ background: '#333', color: 'white', padding: '10px 20px', display: 'flex', justifyContent: 'space-between' }}>
      <h2>NTTU Phim</h2>
      <nav>
        <Link to="/" style={{ color: 'white', marginRight: '15px' }}>Trang Chủ</Link>
        <Link to="/about" style={{ color: 'white' }}>Giới Thiệu</Link>
      </nav>
    </header>
  );
}
export default Header;