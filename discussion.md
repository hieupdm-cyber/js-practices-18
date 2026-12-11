# 1. Guard Clauses giúp ích gì cho bộ nhớ hoặc tốc độ xử lý?

Guard Clauses giúp hàm kết thúc sớm khi phát hiện điều kiện không hợp lệ (return ngay), tránh kiểm tra những điều kiện không cần thiết. Điều này có thể giảm số lần xử lý và giúp code dễ đọc hơn. Tuy nhiên, mức tiết kiệm bộ nhớ thường không đáng kể.

# 2. Tại sao không cần dùng từ khóa else nữa?

Vì return kết thúc hàm ngay lập tức. Khi một điều kiện được thỏa mãn, chương trình đã thoát khỏi hàm nên không cần else để ngăn các đoạn code phía sau chạy tiếp.

# 3. Định luật De Morgan đóng vai trò gì trong việc làm phẳng code?

   De Morgan giúp biến đổi điều kiện phủ định của biểu thức logic, giúp viết các điều kiện kiểm tra rõ ràng hơn.

Hai quy tắc:
- !(A && B) tương đương !A || !B.
- !(A || B) tương đương !A && !B.
   Trong Guard Clauses, em có thể dùng các điều kiện phủ định để kiểm tra trường hợp không hợp lệ trước, sau đó xử lý trường hợp hợp lệ ở cuối hàm.