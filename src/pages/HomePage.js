import { Link } from 'react-router-dom';

// Mảng mock data thông tin phim
const mockMovies = [
  { id: 1, title: 'Lật Mặt 7', desc: 'Phim tình cảm gia đình cảm động.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgSSX-8N56Oq3LajJT-1GjWEfRcFZOyGh6v3ZiQksPMg&s=10/150' },
  { id: 2, title: 'Mai', desc: 'Phim chiếu rạp doanh thu khủng.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxn57nVeu4J-DOZutasbhE8qljoKEgaPAmAMCLYuLHxg&s=10/150' },
  { id: 3, title: 'Đào, Phở và Piano', desc: 'Phim lịch sử chiến tranh.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdLGsrqmK65iyoX0s27OsGYpPL2W7wSutW2bhMQttVxw&s=10/150' },
];

function HomePage() {
  return (
    <div>
      <h1>Danh sách phim nổi bật</h1>
      <div style={{ display: 'flex', gap: '20px' }}>
        {mockMovies.map(movie => (
          <div key={movie.id} style={{ border: '1px solid #ccc', padding: '10px', width: '200px' }}>
            <img src={movie.img} alt={movie.title} width="100%" />
            <h3>{movie.title}</h3>
            <p>{movie.desc}</p>
            <Link to={`/movie/${movie.id}`}>Xem chi tiết</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
export default HomePage;