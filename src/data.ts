import { Post } from './types';

export const samplePosts: Post[] = [
  {
    id: '1',
    title: 'Danh sách các xã, phường ở miền Trung có thể bị lũ quét, ngập úng',
    author: 'Nguyễn Hải',
    thumbnail: 'https://cdnphoto.dantri.com.vn/XXH0BaCr7hXhnuFQtuodKGtUMbU=/thumb_w/1360/2025/10/22/danh-sach-cac-xa-phuong-o-mien-trung-co-the-bi-anh-huong-boi-mua-lu-1761118330833.jpg',
    content: `Chiều 22/10, Cục Khí tượng thủy văn (Bộ Nông nghiệp và Môi trường) cho biết, do ảnh hưởng của hoàn lưu bão số 12 (bão Fengshen) đi kèm với không khí lạnh và gió đông, từ đêm 22 đến 24/10, Quảng Trị - Đà Nẵng có mưa to đến rất to với lượng mưa 400-600mm, cục bộ có nơi mưa to trên 800mm.

Khu vực Hà Tĩnh, Quảng Ngãi lượng mưa 100-250mm, cục bộ có nơi trên 400mm.

Ngày 25-27/10, do ảnh hưởng của không khí lạnh kết hợp gió đông nên Quảng Trị, Huế có mưa 200-300mm, cục bộ trên 500mm. Hà Tĩnh, Đà Nẵng, Quảng Ngãi mưa 100-200mm, cục bộ có nơi trên 300mm.

Sau ngày 27/10, mưa có khả năng tiếp tục kéo dài ở khu vực Trung Bộ.

Cơ quan khí tượng thủy văn cảnh báo nguy cơ ngập lụt sâu diện rộng từ Quảng Trị đến Quảng Ngãi và nguy cơ cao xảy ra lũ quét trên các sông, suối và sạt lở đất trên các sườn dốc vùng núi từ Quảng Trị đến Quảng Ngãi.

Dự báo chi tiết các khu vực có nguy cơ chịu tác động của gió mạnh, lũ quét, ngập lụt:

Quảng Trị:

Nguy cơ gió bão mạnh tại 16 xã, phường: Xã (X.) Hòa Trạch, Nam Gianh, Nam Ba Đồn, Quảng Trạch, Tân Gianh, Bắc trạch, Nam Trạch, Hoàn Lão, Nam Trạch, phường (P.) Đồng Thuận, Quảng Ninh, Ninh Châu, Trường Ninh, Lệ Thủy, Cam Hồng, Sen Ngư, Tân Mỹ, P. Đồng Hới, Cửa Việt, Cửa Tùng, Mỹ Thủy.

Nguy cơ lũ quét, sạt lở đất tại 41 xã, phường: Bắc Trạch, Dân Hóa, Đồng Lê, Hòa Trạch, Kim Điền, Kim Phú, Minh Hóa, Nam Ba Đồn, Phú Trạch, Quảng Trạch, Tân Gianh, Tân Thành, Thượng Trạch, Trung Thuần, Tuyên Bình, Tuyên Hóa, Tuyên Phú, Tuyên Sơn,

A Dơi, Bố Trạch, Đông Trạch, Hoàn Lão, Nam Gianh, Phong Nha, Tuyên Lâm, Hướng Lập, Hướng Phùng, Khe Sanh, Kim Ngân, La Lay, Lao Bảo, Lệ Ninh, Lìa,  P. Đồng Sơn, Quảng Ninh, Tà Rụt, Tân Lập, Trường Ninh, Trường Phú, Trường Sơn.

Nguy cơ ngập lụt nghiêm trọng tại 40 xã, phường: Ái Tử, Ba Lòng, P. Ba Đồn, Bắc Trạch, Bến Hải, P. Bắc Gianh, Cam Hồng, Cam Lộ, Cửa Việt, P. Đồng Hới, Đồng Lê, P. Đồng Sơn, P. Đồng Thuận, P. Đông Hà, Gio Linh, Hải Lăng, Hiếu Giang, Kim Ngân, Lệ Ninh, Lệ Thủy,

Xả lũ hồ thủy điện Hòa Bình lúc 15h
AI ĐỀ XUẤT BẠN NÊN ĐỌC
Xả lũ hồ thủy điện Hòa Bình lúc 15h
Mỹ Thủy, Nam Ba Đồn, Nam Gianh, P. Nam Đông Hà, Ninh Châu, Quảng Ninh, Quảng Trạch, Sen Ngư, Tân Gianh, Tân Mỹ, Triệu Bình, Triệu Cơ, Triệu Phong, Trường Ninh, Trường Phú, Trung Thuần, Tuyên Bình, Tuyên Hóa, Tuyên Phú, Vĩnh Định.

Huế:

Nguy cơ gió bão mạnh tại 15 xã, phường: Phong Dinh, Phong Phú, Đan Điền, Phong Quảng, Quảng Điền, Thuận An, Hóa Châu, Dương Nỗ, Mỹ Thượng, Phú Hồ, Phú Vang, Phú Vinh, Vinh Lộc, Phú Lộc, Chân Mây - Lăng Cô

Nguy cơ lũ quét, sạt lở đất tại 14 xã, phường: A Lưới 1-5, Phong Điền, Long Quảng, Khe Tre, Nam Đông, Chân Mây - Lăng Cô, Bình Điền, Hương Thủy, Lộc An, Phú Lộc là những xã/phường có nguy cơ cao.

Nguy cơ ngập lụt tại gần 30 xã, phường: Phong Dinh, Phong Phú, Phong Quảng, Phong Thái, Đan Điền, Quảng Điền, Hóa Châu, Dương Nỗ, Thuận An, Hương Trà, Hương An, Kim Trà, Mỹ Thượng, Phú Hồ, Kim Long, Thuận Hóa, Phú Xuân, Thủy Xuân, Hương Thủy, Vỹ Dạ,

An Cựu, Thanh Thủy, Phú Vinh, Phú Vang, Vinh Lộc, Phú Bài, Lộc An, Hưng Lộc, quốc lộ 1 đoạn qua địa phận các xã Phú Lộc, Lộc An, Hưng Lộc có nhiều điểm ngập sâu và kéo dài vài trăm mét (do mưa đổ về từ dãy Bạch Mã chảy tràn qua đường). ` ,
    category: 'Khác',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Hơn 520kg vàng lậu đã đến tay những đại gia nào ở Hà Nội?',
    author: 'Hải Nam',
    thumbnail: 'https://cdnphoto.dantri.com.vn/c1C-2b2r2w4yVatMjLW9XXy7-H8=/thumb_w/1360/2025/10/21/vang-1761056466684.jpg',
    content:`Trong vụ án buôn lậu xảy ra tại Công ty TNHH MTV vàng bạc đá quý Hoàn Huế (tỉnh Lào Cai), Cơ quan Cảnh sát điều tra Bộ Công an cáo buộc đã có hơn 520kg vàng lậu được vận chuyển trái phép từ Trung Quốc về Việt Nam để tiêu thụ.

Theo kết luận điều tra, từ ngày 2/9/2024 đến ngày 2/12/2024, Trần Thị Hoàn (40 tuổi, người điều hành hoạt động Công ty Hoàn Huế) đã mua của "Bà Béo" (chưa rõ tung tích, người Trung Quốc) và Phạm Tuấn Hải (55 tuổi, nguyên Giám đốc Công ty TNHH Kinh doanh Thương mại và Dịch vụ Thăng Long) tổng hơn 521kg vàng, trị giá hơn 1.150 tỷ đồng.

Sau khi xóa bỏ thông tin thể hiện nguồn gốc nước ngoài và cắt nhỏ, Hoàn đã bán vàng cho các khách hàng tại TP Hà Nội để hưởng lợi.

Đồng thời, Hoàn giao cho 2 nhân viên theo dõi, cung cấp tài khoản ngân hàng để khách chuyển tiền mua vàng; giao nhân viên trực tiếp giao vàng cho khách tại TP Hà Nội và cung cấp số tài khoản hoặc nhận tiền mặt`,
    category: 'Khác',
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
  {
    id: '3',
    title: 'Bộ trưởng nói gì khi đại biểu Quốc hội bức xúc về chậm, hủy chuyến bay?',
    author: 'Lê C',
    thumbnail: 'https://cdnphoto.dantri.com.vn/Z-Pa2d-5i1IyRZkusojWEiE0oP0=/thumb_w/1360/2025/10/22/202410261056139138dsc0080-edited-1761117915782.jpg',
    content: 'Bộ trưởng nói gì khi đại biểu Quốc hội bức xúc về chậm, hủy chuyến bay?'.repeat(30),
    category: 'Khác',
    createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
  },
  {
    id: '4',
    title: 'Vụ bê tông, kính "từ trên trời rơi xuống": Một người chết, công an vào cuộc',
    author: 'Phạm D',
    thumbnail: 'https://cdnphoto.dantri.com.vn/eRanIsRVFtNj3A3dKqpCIFd3Yy4=/thumb_w/1360/2025/10/22/roi-kinh-1761112141705.jpg',
    content: 'Vụ bê tông, kính "từ trên trời rơi xuống": Một người chết, công an vào cuộc'.repeat(30),
    category: 'Đời sống',
    createdAt: new Date(Date.now() - 86400000 * 20).toISOString(),
  },
  {
    id: '5',
    title: 'Tỷ phú Mỹ và lời khuyên chí mạng cho người trẻ về "mỏ vàng" việc làm',
    author: 'Hoàng E',
    thumbnail: 'https://cdnphoto.dantri.com.vn/5l6SG5OMT4VhfMUAhy-FOsd-hbk=/thumb_w/1360/2025/10/22/108167255-1751482455459-gettyimages-2204471367-dsc00553dlftygabjpeg-1761123467292.jpeg',
    content: 'Tỷ phú Mỹ và lời khuyên chí mạng cho người trẻ về "mỏ vàng" việc làm'.repeat(30),
    category: 'Công nghệ',
    createdAt: new Date(Date.now() - 86400000 * 30).toISOString(),
  },
];
