// Fungsi untuk menemukan Highest Palindrome yang dapat dibentuk dengan mengubah paling banyak 'k' digit pada string 's'
// String 's' yang mempresentasikan sebuah angka dan sebuah bilangan bulat 'k'

function highestPalindrome(s, k) {
    let n = s.length;
    let arr = s.split('');
    let changes = new Array(n).fill(false); // menandai digit mana yang sudah diubah

    // Tahap 1: buat string jadi palindrome dengan minimal perubahan
    let left = 0;
    let right = n - 1;
    while (left < right) {
        if (arr[left] !== arr[right]) {
            // ambil digit yang lebih besar supaya jadi palindrome
            if (arr[left] > arr[right]) {
                arr[right] = arr[left];
            } else {
                arr[left] = arr[right];
            }
            changes[left] = changes[right] = true;
            k--; // kurangi jatah perubahan
        }
        left++;
        right--;
    }

    // Kalau perubahan sudah habis tapi belum palindrome, return -1
    if (k < 0) {
        return -1;
    }

    // Tahap 2: optimalkan palindrome menjadi yang terbesar
    left = 0;
    right = n - 1;
    while (left <= right) {
        // Kalau posisi kiri == kanan (tengah) → bisa ganti jadi '9' kalau masih ada k
        if (left === right) {
            if (k > 0 && arr[left] !== '9') {
                arr[left] = '9';
                k--;
            }
        } else {
            // kalau salah satu digit sudah diubah sebelumnya
            if (arr[left] !== '9') {
                if (changes[left] || changes[right]) {
                    // sudah diubah → butuh 1 perubahan lagi untuk jadi '9'
                    if (k > 0) {
                        arr[left] = arr[right] = '9';
                        k--;
                    }
                } else {
                    // belum pernah diubah → butuh 2 perubahan untuk jadi '9'
                    if (k >= 2) {
                        arr[left] = arr[right] = '9';
                        k -= 2;
                    }
                }
            }
        }
        left++;
        right--;
    }

    return arr.join('');
}

// 3 Input
console.log("Input: 3943, k=1 -> Output:", highestPalindrome("3943", 1));
console.log("Input: 932239, k=2 -> Output:", highestPalindrome("932239", 2));
console.log("Input: 12321, k=1 -> Output:", highestPalindrome("12321", 1));
