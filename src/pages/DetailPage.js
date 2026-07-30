import { useParams } from 'react-router-dom';

function DetailPage() {
  const { id } = useParams();
  
  return (
    <div>
      <h1>Chi tiết phim</h1>
      <p>Đang hiển thị thông tin chi tiết cho bộ phim có ID: {id}</p>
      {/* Thực tế sẽ fetch data dựa vào ID ở đây, bài Lab chỉ yêu cầu giao diện cơ bản */}
      <p>Thể loại: Hành động / Tình cảm</p>
      <p>Đạo diễn: Ẩn danh</p>
      <button onClick={() => window.history.back()}>Quay lại</button>
    </div>
  );
}
export default DetailPage;