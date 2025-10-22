// Đợi cho toàn bộ nội dung HTML được tải xong
document.addEventListener('DOMContentLoaded', function() {
    
    /* --- Lấy các phần tử (elements) --- */
    
    // Nút "Thêm sản phẩm"
    const addProductBtn = document.getElementById('addProductBtn');
    
    // Form "Thêm sản phẩm" (form đang bị ẩn)
    const addProductForm = document.getElementById('addProductForm');
    
    // Nút "Tìm"
    const searchBtn = document.getElementById('searchBtn');
    
    // Ô nhập tìm kiếm
    const searchInput = document.getElementById('searchInput');
    
    // Danh sách chứa tất cả sản phẩm
    const productList = document.getElementById('product-list');
    
    /* --- Chức năng 1: Ẩn/Hiện Form Thêm Sản Phẩm (Bài 3) --- */
    
    addProductBtn.addEventListener('click', function() {
        // Khi bấm nút "Thêm sản phẩm":
        // 1. Lấy form
        // 2. Thêm hoặc xóa class 'hidden'
        // Nếu form đang có class 'hidden' -> nó sẽ bị xóa đi (form hiện ra)
        // Nếu form không có class 'hidden' -> nó sẽ được thêm vào (form ẩn đi)
        addProductForm.classList.toggle('hidden'); // [cite: 137, 145]
    });
    /* --- Chức năng 2: Tìm kiếm sản phẩm (Bài 3) --- */
    
    // Gắn sự kiện 'click' cho nút "Tìm"
    searchBtn.addEventListener('click', function() {
        // 1. Lấy từ khóa người dùng nhập, đổi sang chữ thường (để tìm kiếm không phân biệt hoa/thường) [cite: 126]
        const searchTerm = searchInput.value.toLowerCase();
        
        const allProducts = document.querySelectorAll('.product-item');
        
        // 3. Duyệt qua từng sản phẩm một [cite: 127]
        allProducts.forEach(function(product) {
            // 4. Lấy tên của sản phẩm (giả sử tên nằm trong thẻ <h3>)
            // .querySelector('h3') sẽ tìm thẻ <h3> đầu tiên bên trong <article class="product-item">
            const productName = product.querySelector('h3').textContent.toLowerCase();
            
            // 5. Kiểm tra xem tên sản phẩm có chứa từ khóa tìm kiếm không [cite: 128]
            if (productName.includes(searchTerm)) {
                // Nếu có chứa: Hiển thị sản phẩm đó
                // (Gán về 'block' hoặc '' đều được, miễn là xóa 'none')
                product.style.display = 'block'; // [cite: 130]
            } else {
                // Nếu không chứa: Ẩn sản phẩm đó đi
                product.style.display = 'none'; // [cite: 131]
            }
        });
    });

    /* --- Chức năng 3: Thêm sản phẩm mới --- */

    // 1. Lấy phần tử form
    // (Chúng ta đã lấy ở trên rồi, là biến 'addProductForm')
    
    // 2. Gắn sự kiện 'submit' cho form
    addProductForm.addEventListener('submit', function(event) {
        // 3. Ngăn chặn hành vi mặc định của form (tải lại trang)
        event.preventDefault(); // [cite: 187]
        
        // 4. Lấy giá trị từ các ô input
        const name = document.getElementById('newName').value.trim(); // .trim() để xóa khoảng trắng thừa
        const price = document.getElementById('newPrice').value.trim();
        const desc = document.getElementById('newDesc').value.trim();
        
        // Lấy phần tử để hiển thị lỗi
        const errorMsg = document.getElementById('errorMsg');
        
        // 5. Validate dữ liệu (Kiểm tra hợp lệ) [cite: 157]
        const priceValue = parseFloat(price); // Chuyển giá sang dạng số
        
        if (!name || isNaN(priceValue) || priceValue <= 0) {
            // Nếu tên rỗng HOẶC giá không phải là số HOẶC giá nhỏ hơn 0
            errorMsg.textContent = "Vui lòng nhập tên và giá hợp lệ (giá phải > 0)."; // [cite: 161, 196]
        } else {
            // 6. Nếu dữ liệu hợp lệ: Tạo phần tử HTML mới
            errorMsg.textContent = ""; // Xóa thông báo lỗi cũ
            
            // Tạo một thẻ <article> mới
            const newItem = document.createElement('article');
            newItem.className = 'product-item'; // [cite: 202]
            
            // Điền nội dung cho sản phẩm mới (dùng template string cho dễ) [cite: 209-211]
            newItem.innerHTML = `
                <h3>${name}</h3>
                <p>${desc}</p>
                <p>Giá: <span>${priceValue.toLocaleString()} VNĐ</span></p>
            `;
            
            // 7. Chèn sản phẩm mới vào danh sách
            // (Chúng ta đã lấy 'productList' ở trên)
            productList.prepend(newItem); // .prepend() để thêm vào ĐẦU danh sách [cite: 216]
            
            // 8. Dọn dẹp form
            addProductForm.reset(); // Xóa trắng các ô input [cite: 225]
            addProductForm.classList.add('hidden'); // Ẩn form đi [cite: 227]
        }
    });

    /* --- Chức năng 4: Nút Hủy (Cancel) --- */
    
    // Lấy nút Hủy
    const cancelBtn = document.getElementById('cancelBtn');
    
    cancelBtn.addEventListener('click', function() {
        // Khi bấm Hủy, chỉ cần ẩn form và xóa thông báo lỗi
        addProductForm.classList.add('hidden');
        document.getElementById('errorMsg').textContent = "";
    });

});