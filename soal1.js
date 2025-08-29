// Fungsi untuk menyelesaikan rumus A000124 of Sloane’s OEIS
// Fungsi sloaneA000124(n) akan menghitung deret sebanyak n elemen
// Deret dihitung dengan Rumus: a(n) = n*(n+1)/2 + 1

function sloaneA000124(n) {
    let result = [];
    for (let i = 0; i < n; i++) {
        let value = (i * (i + 1)) / 2 + 1;
        result.push(value);
    }
    return result.join("-")
}

// 3 Input
console.log("Input: 7 -> Output:", sloaneA000124(7));
console.log("Input: 10 -> Output:", sloaneA000124(10));
console.log("Input: 5 -> Output:", sloaneA000124(5));
