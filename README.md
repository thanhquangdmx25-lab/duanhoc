# Xạ thủ – Cinematic 3D V10

## Cập nhật V10
- Giữ nguyên câu hỏi, đáp án, âm thanh, video/tình huống và logic tính điểm của bản V9.
- Nâng cấp hậu kỳ riêng cho hoạt cảnh đường phố: EffectComposer, RenderPass, UnrealBloomPass nhẹ và OutputPass; vẫn có fallback sang renderer.render nếu hậu kỳ không khả dụng.
- HDRI `./assets/hdri/sky.hdr` được dùng làm background và PMREM environment; fallback cảnh chiều tà vẫn hoạt động khi thiếu HDRI.
- Giữ hệ thống đua ngựa/đua vịt: GLB, Water + waternormals, bụi, wake rings, confetti, camera bám đầu và camera chiến thắng.
- Giữ Vinh 1.65m, Thảo 1.42m và Chú lạ mặt 1.72m; Chú lạ mặt clone riêng từ `vinh.glb`, vật liệu được clone tách biệt.
- Đánh dấu geometry dùng chung từ GLB cache để tránh dispose nhầm buffer khi chạy lại hoạt cảnh nhiều lần.

## Tài nguyên cần đặt vào `assets/`

```text
assets/
├── hdri/
│   └── sky.hdr
└── models/
    ├── horse.glb
    ├── duck.glb
    ├── waternormals.jpg
    ├── vinh.glb
    └── thao.glb
```

Nếu thiếu GLB/HDR/normal map, trang sẽ dùng các môi trường hoặc nhân vật 3D dự phòng tương ứng. Tài nguyên Three.js/addons được tải từ jsDelivr (cần Internet); phiên bản cố định 0.179.1.

## Chạy local
- Windows: chạy `run-localhost.bat`.
- macOS/Linux: chạy `./run-localhost.sh`.
- Mở `http://localhost:8000/`.
- Cần Python 3 và trình duyệt hỗ trợ WebGL.

## Deploy Netlify
Đưa toàn bộ thư mục này lên Netlify. Nếu thay file trong website hiện có, chỉ thay `index.html` và giữ nguyên thư mục `assets/` thực tế đang sử dụng.
