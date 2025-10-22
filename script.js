
document.addEventListener('DOMContentLoaded', function() {

    /* --- (A) LẤY CÁC PHẦN TỬ DOM CẦN THIẾT --- */
    
    // Nút và Form 
    const addProductBtn = document.getElementById('addProductBtn');
    const addProductForm = document.getElementById('addProductForm');
    const cancelBtn = document.getElementById('cancelBtn');
    const errorMsg = document.getElementById('errorMsg');

    // Tìm kiếm 
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');

    // Danh sách sản phẩm (Nơi để "vẽ" sản phẩm vào)
    const productList = document.getElementById('product-list');


    /*  KHỞI TẠO DỮ LIỆU VÀ LOCALSTORAGE  */

    // 'products' là mảng chứa toàn bộ dữ liệu. Đây là "nguồn sự thật" (source of truth).
    let products = []; 

    // 3 sản phẩm mẫu để dùng khi localStorage trống
    const initialProducts = [
        { name: 'Sách "Nhà Giả Kim"', price: 120000, desc: 'Một cuốn tiểu thuyết kinh điển về hành trình theo đuổi vận mệnh.' },
        { name: 'Sách "Đắc Nhân Tâm"', price: 150000, desc: 'Nghệ thuật giao tiếp và ứng xử thông minh.' },
        { name: 'Sách "Tội Ác và Trừng Phạt"', price: 180000, desc: 'Tiểu thuyết tâm lý tội phạm sâu sắc của Dostoevsky.' }
    ];

    // Hàm lưu dữ liệu vào LocalStorage
    function saveToLocalStorage(data) {
        [cite_start]// Chuyển mảng/đối tượng JS thành chuỗi JSON để lưu [cite: 238]
        localStorage.setItem('products', JSON.stringify(data));
    }

    // Hàm tải dữ liệu từ LocalStorage
    function loadFromLocalStorage() {
        const localStorageData = localStorage.getItem('products');
        
        if (localStorageData) {
            [cite_start]// Nếu CÓ: Chuyển chuỗi JSON ngược lại thành mảng/đối tượng JS [cite: 239]
            products = JSON.parse(localStorageData);
        } else {
            [cite_start]// Nếu KHÔNG: Dùng 3 sản phẩm mẫu và lưu vào localStorage [cite: 240]
            products = initialProducts; 
            saveToLocalStorage(products);
        }
    }


    /* HÀM HIỂN THỊ (RENDER) DỮ LIỆU */

    /**
     * Hàm này nhận vào một mảng sản phẩm và "vẽ" chúng ra màn hình.
     * đều sẽ gọi hàm này để cập nhật giao diện.
     */
    function renderProducts(productsToRender) {
        // 1. Xóa sạch nội dung cũ trong danh sách
        // (Chúng ta giữ lại thẻ <h2>)
        productList.innerHTML = '<h2>Sản phẩm nổi bật</h2>';
        
        // 2. Nếu không có sản phẩm nào (ví dụ: tìm kiếm không ra)
        if (productsToRender.length === 0) {
            productList.innerHTML += '<p>Không tìm thấy sản phẩm nào.</p>';
            return; // Dừng hàm
        }

        // 3. Lặp qua mảng dữ liệu và tạo HTML cho từng sản phẩm
        productsToRender.forEach(function(product) {
            const newItem = document.createElement('article');
            newItem.className = 'product-item'; //
            
            // Dùng template string để tạo nội dung HTML
            newItem.innerHTML = `
                <h3>${product.name}</h3>
                <p>${product.desc}</p>
                <p>Giá: <span>${product.price.toLocaleString()} VNĐ</span></p>
            `;
            
            // 4. Thêm sản phẩm vào danh sách trên trang
            productList.appendChild(newItem); //
        });
    }


    /* --- (D) CHỨC NĂNG 1: ẨN/HIỆN FORM  --- */
    
    addProductBtn.addEventListener('click', function() {
        [cite_start]addProductForm.classList.toggle('hidden'); // [cite: 137, 145]
    });

    cancelBtn.addEventListener('click', function() {
        addProductForm.classList.add('hidden');
        errorMsg.textContent = ""; // Xóa lỗi (nếu có)
    });


    /* --- (E) CHỨC NĂNG 2: TÌM KIẾM  --- */
    
    searchBtn.addEventListener('click', function() {
        // 1. Lấy từ khóa, đổi sang chữ thường
        const searchTerm = searchInput.value.toLowerCase();
        
        // 2. Lọc mảng 'products' thay vì duyệt DOM
        // Hàm filter() sẽ trả về một mảng mới chứa các sản phẩm thỏa mãn điều kiện
        const filteredProducts = products.filter(function(product) {
            return product.name.toLowerCase().includes(searchTerm);
        });
        
        // 3. "Vẽ" lại danh sách sản phẩm chỉ với kết quả đã lọc
        renderProducts(filteredProducts);
    });


    /* --- (F) CHỨC NĂNG 3: THÊM SẢN PHẨM  --- */

    addProductForm.addEventListener('submit', function(event) {
        [cite_start]// 1. Ngăn form tải lại trang [cite: 187]
        event.preventDefault(); 
        
        // 2. Lấy giá trị từ form
        const name = document.getElementById('newName').value.trim();
        const price = document.getElementById('newPrice').value.trim();
        const desc = document.getElementById('newDesc').value.trim();
        
        [cite_start]// 3. Validate (Kiểm tra) [cite: 157-159]
        const priceValue = parseFloat(price); // Chuyển giá sang số
        
        if (!name || isNaN(priceValue) || priceValue <= 0) {
            errorMsg.textContent = "Vui lòng nhập tên và giá hợp lệ (giá phải > 0).";
            return; // Dừng lại, không thêm
        }
        
        // 4. Tạo đối tượng sản phẩm mới
        const newProduct = {
            name: name,
            price: priceValue,
            desc: desc
        };
        
        // 5. Thêm sản phẩm mới vào ĐẦU mảng 'products'
        products.unshift(newProduct);
        
        [cite_start]// 6. Lưu mảng mới vào LocalStorage [cite: 238]
        saveToLocalStorage(products);
        
        // 7. "Vẽ" lại toàn bộ danh sách sản phẩm (đã bao gồm sản phẩm mới)
        renderProducts(products);
        
        // 8. Dọn dẹp
        addProductForm.reset(); [cite_start]// Xóa trắng form [cite: 225]
        addProductForm.classList.add('hidden'); [cite_start]// Ẩn form đi [cite: 227]
        errorMsg.textContent = ""; // Xóa thông báo lỗi
    });


    /* --- (G) CHẠY LẦN ĐẦU TIÊN KHI TẢI TRANG --- */

    // 1. Tải dữ liệu từ localStorage (hoặc tạo mới)
    loadFromLocalStorage(); 
    
    // 2. "Vẽ" toàn bộ sản phẩm ra màn hình
    renderProducts(products); 

}); // <-- Kết thúc 'DOMContentLoaded'