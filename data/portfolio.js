// Sửa nội dung portfolio tại đây, sau đó tải lại trang.
// Ảnh/video PAYT: chép vào assets/payt/, rồi thêm vào media theo mẫu ở cuối file.
window.PORTFOLIO_DATA = {
    profile: {
        name: 'Nguyễn Đức Anh',
        alias: 'Maruchi_VN',
        headline: 'Marketing · Công nghệ · Định hướng User Acquisition',
        intro: 'Mình là Đức Anh, sinh viên năm nhất ngành Marketing chất lượng cao tại Học viện Công nghệ Bưu chính Viễn thông (PTIT), dự kiến tốt nghiệp năm 2030. Mình yêu thích công nghệ, quan tâm đến dữ liệu và hành vi người dùng, đang tìm hiểu hướng User Acquisition cho game và ứng dụng.',
        learning: 'Hiện mình tham gia ban Media và ban Phần mềm của CLB PAYT, đồng thời phát triển dự án FinalGate trong khuôn khổ P-Innovation.',
        skills: ['Python', 'JavaScript', 'HTML', 'CSS', 'Canva', 'CapCut'],
        skillNote: 'Mình dùng lập trình để dựng demo ứng dụng, Canva để thiết kế poster và slide, CapCut để biên tập video. Ngoại ngữ: có chứng chỉ tiếng Anh B2.',
        email: 'ducanh80022161@gmail.com',
        github: 'https://github.com/MaruchiVN/Maruchi.github.io',
        facebook: 'https://www.facebook.com/DucAnhNguyen6822/'
    },
    highlights: [
        { value: '04', label: 'Buổi meeting PAYT đã quay, chụp' },
        { value: '01', label: 'Poster CLB đã hỗ trợ thiết kế' },
        { value: 'B2', label: 'Chứng chỉ tiếng Anh' }
    ],
    projects: [
        {
            id: 'finalgate',
            title: 'FinalGate',
            category: 'Dự án · P-Innovation',
            status: 'Đang xây dựng MVP',
            summary: 'Trợ lý học thuật hỗ trợ sinh viên đọc hiểu yêu cầu, định hướng triển khai và kiểm tra bài tiểu luận.',
            role: 'Lên ý tưởng, tìm hiểu nhu cầu sinh viên, phân tích định hướng ứng dụng và phương án kiếm tiền.',
            context: 'Ý tưởng xuất phát từ khó khăn của bản thân khi lần đầu làm tiểu luận và những trao đổi quan sát được trong cộng đồng sinh viên. Đây là cơ sở hình thành giả thuyết nhu cầu ban đầu.',
            contributions: [
                'Đóng góp ý tưởng và xác định nhóm người dùng sinh viên cần hỗ trợ làm tiểu luận.',
                'Phân tích hướng phát triển ứng dụng và phương án kiếm tiền dự kiến.',
                'Trao đổi với anh chị có kinh nghiệm để điều chỉnh hướng triển khai từ phụ thuộc hoàn toàn vào AI sang kết hợp thuật toán với AI, phù hợp nguồn lực của nhóm.'
            ],
            progress: 'Đã hoàn thành bước lập kế hoạch, phân tích nhu cầu ban đầu và định hướng sản phẩm. Nhóm đang xây dựng sản phẩm khả dụng tối thiểu (MVP).',
            next: 'Hoàn thiện MVP để kiểm tra các giả thuyết về nhu cầu và tính hữu ích với người dùng thực tế.',
            tags: ['Nhu cầu người dùng', 'Định hướng sản phẩm', 'Mô hình doanh thu'],
            cover: 'assets/finalgate/finalgate-overview.png',
            coverAlt: 'Tổng quan FinalGate và giao diện sản phẩm minh họa trong P-Innovation 2027',
            coverLabel: 'TỪ VẤN ĐỀ ĐẾN SẢN PHẨM',
            tone: 'violet',
            media: [
                {
                    type: 'image',
                    src: 'assets/finalgate/finalgate-overview.png',
                    title: 'FinalGate — tổng quan và giao diện minh họa',
                    alt: 'Ý tưởng, vấn đề, giải pháp và giao diện minh họa của FinalGate',
                    caption: 'Ảnh minh họa định hướng sản phẩm trong P-Innovation 2027. Dự án hiện đang xây dựng MVP.'
                }
            ]
        },
        {
            id: 'payt',
            title: 'Truyền thông CLB PAYT',
            category: 'Hoạt động · PTIT',
            status: 'Đang tham gia',
            summary: 'Ghi lại hoạt động của CLB qua ảnh, video và hỗ trợ thiết kế ấn phẩm truyền thông.',
            role: 'Thành viên ban Media và ban Phần mềm; phụ trách quay, chụp và hỗ trợ thiết kế.',
            context: 'Tham gia hoạt động CLB giúp mình thực hành sử dụng công cụ, phối hợp với các thành viên và hoàn thành sản phẩm phục vụ truyền thông.',
            contributions: [
                'Thực hiện quay, chụp cho 4 buổi meeting của CLB.',
                'Hỗ trợ thiết kế 1 poster đã được đăng trên trang của CLB.'
            ],
            progress: 'Đã tham gia ghi hình 4 buổi meeting và hỗ trợ 1 poster truyền thông. Các sản phẩm được thực hiện trong hoạt động tập thể của CLB.',
            next: 'Tiếp tục tích lũy sản phẩm và rèn cách sắp xếp công việc khi tham gia các dự án của CLB.',
            tags: ['Quay & chụp', 'Canva', 'CapCut', 'Làm việc nhóm'],
            cover: 'assets/payt/payt-video-preview.png',
            coverAlt: 'Khung hình từ video hoạt động CLB PAYT',
            coverLabel: '04 BUỔI MEETING · 01 POSTER HỖ TRỢ',
            tone: 'blue',
            media: [
                {
                    type: 'video',
                    src: 'assets/payt/payt-birthday.mp4',
                    poster: 'assets/payt/payt-video-preview.png',
                    title: 'Video hoạt động CLB PAYT',
                    caption: 'Tư liệu từ hoạt động CLB PAYT.'
                }
            ]
        },
        {
            id: 'qr-design',
            title: 'Thiết kế QR cá nhân',
            category: 'Thiết kế cá nhân',
            status: 'Sản phẩm thiết kế',
            summary: 'Một mẫu thiết kế QR cá nhân đã có trên portfolio, kết hợp chữ, hình minh họa và màu sắc.',
            role: 'Thiết kế bố cục ấn phẩm cá nhân.',
            context: 'Sản phẩm thiết kế cá nhân được lưu trên portfolio ban đầu.',
            contributions: ['Sắp xếp chữ, hình minh họa và mã QR trong một bố cục.'],
            progress: 'Ấn phẩm được trưng bày như một mẫu thiết kế cá nhân.',
            tags: ['Bố cục', 'Thiết kế cá nhân'],
            cover: 'assets/qrm-duan1.jpg',
            coverAlt: 'Mẫu thiết kế QR cá nhân với chữ Đức Anh và hình minh họa tông hồng, xanh',
            media: [
                {
                    type: 'image',
                    src: 'assets/qrm-duan1.jpg',
                    title: 'Mẫu thiết kế QR cá nhân',
                    alt: 'Ấn phẩm QR cá nhân của Đức Anh',
                    caption: 'Mẫu thiết kế cá nhân đã có trên portfolio.'
                }
            ]
        }
    ]
};

// Mẫu thêm vào media của dự án PAYT (bỏ // ở từng dòng và sửa đúng tên tệp):
// { type: 'image', src: 'assets/payt/poster.jpg', title: 'Poster PAYT',
//   alt: 'Mô tả nội dung poster', caption: 'Vai trò: hỗ trợ thiết kế; sản phẩm của nhóm truyền thông PAYT.' },
// { type: 'image', src: 'assets/payt/meeting-01.jpg', title: 'Meeting PAYT',
//   alt: 'Mô tả bức ảnh', caption: 'Vai trò: chụp ảnh hoạt động CLB.' },
// { type: 'video', src: 'assets/payt/meeting.mp4', title: 'Video hoạt động PAYT',
//   caption: 'Ghi đúng phần mình quay hoặc biên tập; ghi tên người cùng thực hiện nếu cần.' }
