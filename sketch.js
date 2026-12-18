// Python 3 · p5.js global mode
const topics = [["條件判斷", [[1, "x = 3\nif x > 4:\n    x += 2\nprint(x)", [4, 5, 3, 1], 2, "只有 x 大於 4 才會加 2。", 3, false], [1, "x = ___\nif x > 4:\n    x += 2\nprint(x)", [5, 4, 7, 6], 3, "只有 x 大於 4 才會加 2。", 8, true], [1, "x = 3\nprint(x * 2 if x % 2 else x)", [9, 7, 5, 6], 3, "奇數的餘數為 1，才會執行乘 2。", 6, false], [1, "x = ___\nprint(x * 2 if x % 2 else x)", [7, 4, 8, 5], 1, "奇數的餘數為 1，才會執行乘 2。", 4, true], [1, "x = 3\nif x <= 3:\n    x += 1\nelse:\n    x *= 3\nprint(x)", [5, 2, 4, 3], 2, "等於 3 也符合第一個條件，其餘較大的數乘 3。", 4, false], [1, "x = ___\nif x <= 3:\n    x += 1\nelse:\n    x *= 3\nprint(x)", [4, 7, 8, 5], 0, "等於 3 也符合第一個條件，其餘較大的數乘 3。", 12, true], [2, "x = 3\nif 2 < x < 6:\n    x *= 4\nprint(x)", [14, 15, 12, 11], 2, "連鎖比較要求兩側都成立，且不包含端點。", 12, false], [2, "x = ___\nif 2 < x < 6:\n    x *= 4\nprint(x)", [6, 7, 4, 5], 0, "連鎖比較要求兩側都成立，且不包含端點。", 6, true], [2, "x = 3\nif x > 2:\n    x += 1\nif x > 4:\n    x *= 2\nprint(x)", [5, 7, 4, 3], 2, "兩個 if 各自判斷，第二次使用更新後的值。", 4, false], [2, "x = ___\nif x > 2:\n    x += 1\nif x > 4:\n    x *= 2\nprint(x)", [7, 4, 8, 5], 3, "兩個 if 各自判斷，第二次使用更新後的值。", 12, true], [2, "x = 3\nif x >= 5:\n    x += 5\nelif x >= 3:\n    x += 3\nprint(x)", [6, 4, 7, 9], 0, "只會執行第一個成立的分支。", 6, false], [2, "x = ___\nif x >= 5:\n    x += 5\nelif x >= 3:\n    x += 3\nprint(x)", [7, 8, 5, 4], 0, "只會執行第一個成立的分支。", 12, true], [2, "x = 3\nprint((x > 4 and x * 3) or x)", [6, 2, 3, 5], 2, "and 在條件成立時回傳右值，否則由 or 取回 x。", 3, false], [2, "x = ___\nprint((x > 4 and x * 3) or x)", [7, 6, 4, 5], 1, "and 在條件成立時回傳右值，否則由 or 取回 x。", 18, true], [3, "x = 3\nif not (x % 2 or x < 4):\n    x += 9\nprint(x)", [5, 4, 3, 2], 2, "必須是偶數且至少為 4，外層的 not 才會得到 True。", 3, false], [3, "x = ___\nif not (x % 2 or x < 4):\n    x += 9\nprint(x)", [8, 5, 7, 4], 3, "必須是偶數且至少為 4，外層的 not 才會得到 True。", 13, true], [3, "x = 3\nif x > 2:\n    if x % 3 == 0:\n        x //= 3\n    x += 4\nprint(x)", [7, 8, 5, 6], 2, "先檢查是否為 3 的倍數，再執行外層的加法。", 5, false], [3, "x = ___\nif x > 2:\n    if x % 3 == 0:\n        x //= 3\n    x += 4\nprint(x)", [7, 6, 5, 4], 1, "先檢查是否為 3 的倍數，再執行外層的加法。", 6, true], [3, "x = 3\ny = x + 1\nif x < y == 7:\n    y += x\nprint(y)", [7, 2, 3, 4], 3, "必須同時滿足 x 小於 y 和 y 等於 7。", 4, false], [3, "x = ___\ny = x + 1\nif x < y == 7:\n    y += x\nprint(y)", [4, 5, 8, 7], 3, "必須同時滿足 x 小於 y 和 y 等於 7。", 8, true]]], ["迴圈", [[1, "s = 0\nfor i in range(3):\n    s += i\nprint(s)", [6, 3, 1, 2], 1, "從 0 累加到上限減 1。", 3, false], [1, "s = 0\nfor i in range(___):\n    s += i\nprint(s)", [4, 7, 5, 8], 0, "從 0 累加到上限減 1。", 6, true], [1, "s = 1\nfor i in range(1, 3+1):\n    s *= i\nprint(s)", [7, 6, 9, 4], 1, "依序乘上 1 到指定上限，得到階乘。", 6, false], [1, "s = 1\nfor i in range(1, ___+1):\n    s *= i\nprint(s)", [4, 5, 8, 7], 0, "依序乘上 1 到指定上限，得到階乘。", 24, true], [1, "x = 3\nwhile x > 1:\n    x -= 2\nprint(x)", [2, 1, 4, 3], 1, "每次減 2，直到剩下 0 或 1。", 1, false], [1, "x = 6\nwhile x > 1:\n    x -= 2\nprint(x)", [3, 2, 1, 0], 3, "每次減 2，直到剩下 0 或 1。", 0, false], [2, "s = 0\nfor i in range(3, 0, -2):\n    s += i\nprint(s)", [2, 3, 4, 7], 2, "從起點倒數，每次減 2，不含 0。", 4, false], [2, "s = 0\nfor i in range(___, 0, -2):\n    s += i\nprint(s)", [8, 5, 7, 4], 3, "從起點倒數，每次減 2，不含 0。", 6, true], [2, "s = 0\nfor i in range(3):\n    if i % 2:\n        continue\n    s += i\nprint(s)", [2, 5, 4, 3], 0, "continue 跳過奇數，只累加偶數。", 2, false], [2, "s = 0\nfor i in range(6):\n    if i % 2:\n        continue\n    s += i\nprint(s)", [6, 9, 5, 8], 0, "continue 跳過奇數，只累加偶數。", 6, false], [2, "s = 0\nfor i in range(10):\n    if i == 3:\n        break\n    s += i\nprint(s)", [2, 3, 4, 1], 1, "碰到指定值立即離開，該值不會被加進去。", 3, false], [2, "s = 0\nfor i in range(10):\n    if i == ___:\n        break\n    s += i\nprint(s)", [4, 5, 8, 7], 0, "碰到指定值立即離開，該值不會被加進去。", 6, true], [2, "x = 3\nfor i in range(3):\n    x = 2*x - i\nprint(x)", [19, 18, 20, 21], 2, "依序把前一輪結果乘 2，再減去 0、1、2。", 20, false], [2, "x = ___\nfor i in range(3):\n    x = 2*x - i\nprint(x)", [4, 7, 8, 5], 1, "依序把前一輪結果乘 2，再減去 0、1、2。", 52, true], [3, "s = 0\nfor i in range(3):\n    for j in range(i):\n        s += 1\nprint(s)", [2, 5, 1, 3], 3, "第 i 輪內層執行 i 次，總數是各輪次數之和。", 3, false], [3, "s = 0\nfor i in range(___):\n    for j in range(i):\n        s += 1\nprint(s)", [4, 8, 7, 5], 3, "第 i 輪內層執行 i 次，總數是各輪次數之和。", 10, true], [3, "s = 0\nfor i in range(3):\n    if i == 4:\n        break\n    s += 1\nelse:\n    s += 10\nprint(s)", [13, 16, 15, 14], 0, "只有沒有遇到 break 時才執行迴圈的 else。", 13, false], [3, "s = 0\nfor i in range(6):\n    if i == 4:\n        break\n    s += 1\nelse:\n    s += 10\nprint(s)", [5, 6, 4, 2], 2, "只有沒有遇到 break 時才執行迴圈的 else。", 4, false], [3, "x, y = 1, 1\nfor _ in range(3):\n    x, y = y, x+y\nprint(y)", [8, 7, 4, 5], 3, "同時賦值先算右側，每輪把相鄰兩項往前推一位。", 5, false], [3, "x, y = 1, 1\nfor _ in range(___):\n    x, y = y, x+y\nprint(y)", [7, 8, 4, 5], 0, "同時賦值先算右側，每輪把相鄰兩項往前推一位。", 34, true]]], ["字串", [[1, "s = 'py' * 3\nprint(len(s))", [7, 9, 6, 8], 2, "每份 py 有兩個字元，長度為份數的兩倍。", 6, false], [1, "s = 'py' * ___\nprint(len(s))", [6, 5, 7, 4], 0, "每份 py 有兩個字元，長度為份數的兩倍。", 12, true], [1, "s = '1029384756'\nprint(int(s[3]))", [9, 10, 8, 7], 0, "索引從 0 起算，再將該字元轉為整數。", 9, false], [1, "s = '1029384756'\nprint(int(s[___]))", [8, 5, 7, 4], 3, "索引從 0 起算，再將該字元轉為整數。", 3, true], [1, "s = 'aab' * 3\nprint(s.count('a'))", [9, 8, 6, 7], 2, "每組 aab 含兩個 a。", 6, false], [1, "s = 'aab' * ___\nprint(s.count('a'))", [5, 4, 7, 8], 1, "每組 aab 含兩個 a。", 8, true], [2, "s = '123456789'\nprint(int(s[-3]))", [8, 7, 10, 5], 1, "負索引從末尾的 -1 開始往前數。", 7, false], [2, "s = '123456789'\nprint(int(s[-___]))", [4, 5, 7, 6], 3, "負索引從末尾的 -1 開始往前數。", 4, true], [2, "s = '12345678'\nprint(int(s[1:3]))", [21, 23, 26, 25], 1, "切片包含索引 1，不包含停止位置。", 23, false], [2, "s = '12345678'\nprint(int(s[1:___]))", [7, 5, 4, 6], 3, "切片包含索引 1，不包含停止位置。", 23456, true], [2, "s = 'ab' * 3\nprint(s.find('ba', 2) + len(s))", [8, 12, 9, 10], 2, "從索引 2 起找，第一個 ba 在索引 3，再加總長度。", 9, false], [2, "s = 'ab' * ___\nprint(s.find('ba', 2) + len(s))", [7, 5, 8, 4], 0, "從索引 2 起找，第一個 ba 在索引 3，再加總長度。", 17, true], [2, "s = 'x,' * 3\nprint(len(s.split(',')))", [3, 7, 4, 2], 2, "末尾分隔符會多產生一個空字串。", 4, false], [2, "s = 'x,' * ___\nprint(len(s.split(',')))", [8, 7, 4, 5], 1, "末尾分隔符會多產生一個空字串。", 8, true], [3, "s = '12' * 3\nprint(len(s.replace('21','')))", [2, 5, 0, 3], 0, "相鄰兩組交界的 21 都被刪除，只留頭尾。", 2, false], [3, "s = '12' * 6\nprint(len(s.replace('21','')))", [5, 0, 2, 4], 2, "相鄰兩組交界的 21 都被刪除，只留頭尾。", 2, false], [3, "s = '123456789'\nprint(int(s[3:0:-2]))", [45, 41, 42, 44], 2, "從起點每次往前兩格，停在索引 0 之前。", 42, false], [3, "s = '123456789'\nprint(int(s[___:0:-2]))", [4, 5, 7, 6], 3, "從起點每次往前兩格，停在索引 0 之前。", 753, true], [3, "s = 'ab' * 3\nprint(len('-'.join(s[::2])))", [8, 7, 5, 6], 2, "隔一格取出所有 a，再於相鄰字元間插入一個連字號。", 5, false], [3, "s = 'ab' * ___\nprint(len('-'.join(s[::2])))", [7, 8, 5, 4], 3, "隔一格取出所有 a，再於相鄰字元間插入一個連字號。", 7, true]]], ["list 串列", [[1, "a = [1, 2] * 3\nprint(len(a))", [6, 5, 4, 9], 0, "重複整份串列，每份有兩項。", 6, false], [1, "a = [1, 2] * ___\nprint(len(a))", [8, 5, 4, 7], 2, "重複整份串列，每份有兩項。", 8, true], [1, "a = [3, 4, 8]\nprint(a[-2])", [2, 6, 7, 4], 3, "倒數第二項就是中間的元素。", 4, false], [1, "a = [6, 4, 8]\nprint(a[-2])", [5, 2, 4, 6], 2, "倒數第二項就是中間的元素。", 4, false], [1, "a = [2, 5]\na.append(3)\nprint(sum(a))", [13, 11, 10, 8], 2, "append 在尾端新增一項，再把所有項目加總。", 10, false], [1, "a = [2, 5]\na.append(___)\nprint(sum(a))", [4, 7, 8, 5], 0, "append 在尾端新增一項，再把所有項目加總。", 11, true], [2, "a = [1, 3, 8]\nx = a.pop(1)\nprint(x + len(a))", [3, 7, 6, 5], 3, "pop 回傳移除的項目，串列剩兩項。", 5, false], [2, "a = [1, ___, 8]\nx = a.pop(1)\nprint(x + len(a))", [6, 4, 7, 5], 0, "pop 回傳移除的項目，串列剩兩項。", 8, true], [2, "a = list(range(10))\nprint(sum(a[:3]))", [5, 3, 4, 2], 1, "切片取出從 0 到停止位置前一項。", 3, false], [2, "a = list(range(10))\nprint(sum(a[:___]))", [5, 8, 7, 4], 2, "切片取出從 0 到停止位置前一項。", 21, true], [2, "a = [1, 3]\nb = a\nb[0] = 7\nprint(sum(a))", [13, 11, 12, 10], 3, "兩個名稱指向同一份串列，修改會同步反映。", 10, false], [2, "a = [1, ___]\nb = a\nb[0] = 7\nprint(sum(a))", [4, 5, 7, 8], 1, "兩個名稱指向同一份串列，修改會同步反映。", 12, true], [2, "a = [3, 2]\nb = a[:]\nb[0] = 9\nprint(a[0] + b[0])", [12, 14, 15, 13], 0, "切片建立新串列，替換 b 的首項不影響 a。", 12, false], [2, "a = [___, 2]\nb = a[:]\nb[0] = 9\nprint(a[0] + b[0])", [7, 4, 8, 5], 1, "切片建立新串列，替換 b 的首項不影響 a。", 13, true], [3, "a = [i*i for i in range(3)\n     if i % 2]\nprint(sum(a))", [2, 0, 1, 4], 2, "先篩選奇數，再將每個奇數平方後相加。", 1, false], [3, "a = [i*i for i in range(6)\n     if i % 2]\nprint(sum(a))", [36, 33, 35, 38], 2, "先篩選奇數，再將每個奇數平方後相加。", 35, false], [3, "a = [[0]] * 3\na[1][0] = 3\nprint(sum(x[0] for x in a))", [9, 7, 12, 10], 0, "三個位置共用同一個內層串列，修改一次會影響三處。", 9, false], [3, "a = [[0]] * 3\na[1][0] = ___\nprint(sum(x[0] for x in a))", [5, 4, 7, 8], 2, "三個位置共用同一個內層串列，修改一次會影響三處。", 21, true], [3, "a = list(range(3))\na[1:3] = [8]\nprint(sum(a))", [10, 8, 7, 9], 1, "把索引 1 和 2 的兩項換成單一的 8。", 8, false], [3, "a = list(range(___))\na[1:3] = [8]\nprint(sum(a))", [7, 5, 8, 4], 0, "把索引 1 和 2 的兩項換成單一的 8。", 26, true]]], ["dict 字典", [[1, "d = {'a': 3, 'b': 2}\nprint(d['a'])", [3, 5, 1, 4], 0, "用鍵 a 取出對應的值。", 3, false], [1, "d = {'a': ___, 'b': 2}\nprint(d['a'])", [7, 8, 4, 5], 3, "用鍵 a 取出對應的值。", 5, true], [1, "d = {'a': 3}\nprint(d.get('b', 9))", [7, 11, 8, 9], 3, "找不到 b，get 回傳預設值 9。", 9, false], [1, "d = {'a': 6}\nprint(d.get('b', 9))", [7, 11, 9, 10], 2, "找不到 b，get 回傳預設值 9。", 9, false], [1, "d = {'x': 2}\nd['x'] = 3\nprint(sum(d.values()))", [1, 4, 3, 6], 2, "相同的鍵會覆蓋原值。", 3, false], [1, "d = {'x': 2}\nd['x'] = ___\nprint(sum(d.values()))", [8, 7, 4, 5], 3, "相同的鍵會覆蓋原值。", 5, true], [2, "d = {'a': 3}\nd['b'] = d['a'] + 2\nprint(sum(d.values()))", [8, 7, 11, 10], 0, "先算出 b 的值，再將兩個值相加。", 8, false], [2, "d = {'a': ___}\nd['b'] = d['a'] + 2\nprint(sum(d.values()))", [8, 4, 7, 5], 3, "先算出 b 的值，再將兩個值相加。", 12, true], [2, "d = {'a': 3, 'b': 1}\nprint(d.pop('a') + len(d))", [3, 5, 4, 2], 2, "先取出並刪除 a，再計算剩餘鍵數。", 4, false], [2, "d = {'a': ___, 'b': 1}\nprint(d.pop('a') + len(d))", [4, 7, 8, 5], 3, "先取出並刪除 a，再計算剩餘鍵數。", 6, true], [2, "d = {'a': 3}\nd.setdefault('a', 8)\nprint(d['a'])", [5, 3, 2, 1], 1, "鍵已存在，setdefault 保留原值。", 3, false], [2, "d = {'a': ___}\nd.setdefault('a', 8)\nprint(d['a'])", [4, 7, 5, 8], 2, "鍵已存在，setdefault 保留原值。", 5, true], [2, "d = {}\nfor c in 'aba' * 3:\n    d[c] = d.get(c, 0) + 1\nprint(d['a'])", [6, 9, 4, 8], 0, "每組 aba 讓 a 的計數增加 2。", 6, false], [2, "d = {}\nfor c in 'aba' * ___:\n    d[c] = d.get(c, 0) + 1\nprint(d['a'])", [8, 4, 5, 7], 2, "每組 aba 讓 a 的計數增加 2。", 10, true], [3, "d = {i%2:i for i in range(3)}\nprint(sum(d.values()))", [4, 5, 2, 3], 3, "相同餘數的鍵只保留最後一次寫入的值。", 3, false], [3, "d = {i%2:i for i in range(___)}\nprint(sum(d.values()))", [6, 7, 5, 4], 0, "相同餘數的鍵只保留最後一次寫入的值。", 9, true], [3, "d = dict.fromkeys('ab', [])\nd['a'].append(3)\nprint(sum(d['b']))", [2, 4, 3, 5], 2, "兩個鍵共用同一份預設串列。", 3, false], [3, "d = dict.fromkeys('ab', [])\nd['a'].append(___)\nprint(sum(d['b']))", [5, 4, 7, 6], 3, "兩個鍵共用同一份預設串列。", 6, true], [3, "d = {'a': 3, 'b': 2}\ne = d.copy()\ne.update(a=8)\nprint(d['a'] + e['a'])", [11, 12, 14, 13], 0, "更新副本的整數值不會改變原字典。", 11, false], [3, "d = {'a': ___, 'b': 2}\ne = d.copy()\ne.update(a=8)\nprint(d['a'] + e['a'])", [5, 8, 7, 4], 2, "更新副本的整數值不會改變原字典。", 15, true]]], ["set 集合", [[1, "a = {1, 1, 2, 3}\nprint(len(a))", [2, 1, 4, 3], 3, "重複的 1 只算一次。", 3, false], [1, "a = {1, 1, 2, 6}\nprint(len(a))", [4, 1, 5, 3], 3, "重複的 1 只算一次。", 3, false], [1, "a = set(range(3))\nprint(len(a))", [4, 5, 6, 3], 3, "從 0 到上限減 1 都是不同的數。", 3, false], [1, "a = set(range(___))\nprint(len(a))", [4, 6, 7, 5], 1, "從 0 到上限減 1 都是不同的數。", 6, true], [1, "a = {1, 2}\na.add(3)\nprint(sum(a))", [8, 6, 4, 7], 1, "加入新元素後，將集合內的數相加。", 6, false], [1, "a = {1, 2}\na.add(___)\nprint(sum(a))", [8, 7, 5, 4], 1, "加入新元素後，將集合內的數相加。", 10, true], [2, "a = set(range(3))\nprint(sum(a & {1, 3, 5}))", [1, 2, 0, 3], 0, "交集只保留兩邊都有的元素。", 1, false], [2, "a = set(range(6))\nprint(sum(a & {1, 3, 5}))", [7, 9, 10, 12], 1, "交集只保留兩邊都有的元素。", 9, false], [2, "a = set(range(3))\nprint(sum(a - {0, 1}))", [0, 2, 5, 3], 1, "差集移除 0 與 1，保留其餘元素。", 2, false], [2, "a = set(range(___))\nprint(sum(a - {0, 1}))", [7, 5, 8, 4], 0, "差集移除 0 與 1，保留其餘元素。", 20, true], [2, "a = {1, 2, 3}\nprint(sum(a | {2, 9}))", [16, 17, 15, 14], 2, "聯集中的 2 只出現一次。", 15, false], [2, "a = {1, 2, ___}\nprint(sum(a | {2, 9}))", [5, 4, 7, 8], 1, "聯集中的 2 只出現一次。", 16, true], [2, "a = {1, 2, 3}\nprint(sum(a ^ {2, 9}))", [15, 16, 13, 12], 2, "對稱差集移除共有的 2。", 13, false], [2, "a = {1, 2, ___}\nprint(sum(a ^ {2, 9}))", [4, 5, 7, 8], 1, "對稱差集移除共有的 2。", 15, true], [3, "a = {i%4 for i in range(3)}\nprint(sum(a))", [2, 4, 6, 3], 3, "先對 4 取餘數，重複的餘數只加一次。", 3, false], [3, "a = {i%4 for i in range(6)}\nprint(sum(a))", [5, 7, 6, 4], 2, "先對 4 取餘數，重複的餘數只加一次。", 6, false], [3, "a = set(range(3))\nb = a\nb.discard(1)\nprint(sum(a))", [3, 5, 0, 2], 3, "兩個名稱共用集合，刪除 1 也改變 a。", 2, false], [3, "a = set(range(___))\nb = a\nb.discard(1)\nprint(sum(a))", [5, 8, 4, 7], 0, "兩個名稱共用集合，刪除 1 也改變 a。", 9, true], [3, "a = set(range(3))\na.intersection_update({2,4,6})\nprint(sum(a))", [1, 5, 3, 2], 3, "原地保留同時屬於兩集合的偶數。", 2, false], [3, "a = set(range(6))\na.intersection_update({2,4,6})\nprint(sum(a))", [9, 6, 7, 5], 1, "原地保留同時屬於兩集合的偶數。", 6, false]]], ["排序演算法", [[1, "a = [8, 3, 1]\nprint(sorted(a)[1])", [3, 4, 2, 5], 0, "升冪排列後取中間值。", 3, false], [1, "a = [8, ___, 1]\nprint(sorted(a)[1])", [5, 7, 8, 4], 0, "升冪排列後取中間值。", 5, true], [1, "a = [1, 3, 9]\na.sort(reverse=True)\nprint(a[0] - a[1])", [4, 9, 6, 8], 2, "降冪排列後，最大值減去第二大值。", 6, false], [1, "a = [1, ___, 9]\na.sort(reverse=True)\nprint(a[0] - a[1])", [8, 4, 7, 5], 1, "降冪排列後，最大值減去第二大值。", 5, true], [1, "a = [3, 1, 8]\nif a[0] > a[1]:\n    a[0], a[1] = a[1], a[0]\nprint(a[1])", [1, 3, 6, 2], 1, "氣泡排序比較相鄰兩項，較大的移到右側。", 3, false], [1, "a = [___, 1, 8]\nif a[0] > a[1]:\n    a[0], a[1] = a[1], a[0]\nprint(a[1])", [5, 7, 6, 4], 2, "氣泡排序比較相鄰兩項，較大的移到右側。", 6, true], [2, "a = [3, 2, 9, 1]\nfor i in range(3):\n    if a[i] > a[i+1]:\n        a[i], a[i+1] = a[i+1], a[i]\nprint(a[1])", [4, 5, 2, 3], 3, "一輪氣泡排序先交換前兩項，9 最後移到尾端。", 3, false], [2, "a = [___, 2, 9, 1]\nfor i in range(3):\n    if a[i] > a[i+1]:\n        a[i], a[i+1] = a[i+1], a[i]\nprint(a[1])", [7, 5, 6, 4], 2, "一輪氣泡排序先交換前兩項，9 最後移到尾端。", 6, true], [2, "a = [3, 8, 1, 9]\nj = a.index(min(a))\na[0], a[j] = a[j], a[0]\nprint(a[2])", [4, 6, 3, 2], 2, "選擇排序把最小值與首項交換。", 3, false], [2, "a = [___, 8, 1, 9]\nj = a.index(min(a))\na[0], a[j] = a[j], a[0]\nprint(a[2])", [8, 7, 5, 4], 2, "選擇排序把最小值與首項交換。", 5, true], [2, "a = [1, 8, 9]\nx = 3\ni = 0\nwhile i < len(a) and a[i] < x:\n    i += 1\na.insert(i, x)\nprint(a[1])", [1, 3, 6, 4], 1, "找到第一個不小於 x 的位置，將 x 插入。", 3, false], [2, "a = [1, 8, 9]\nx = ___\ni = 0\nwhile i < len(a) and a[i] < x:\n    i += 1\na.insert(i, x)\nprint(a[1])", [5, 7, 4, 6], 3, "找到第一個不小於 x 的位置，將 x 插入。", 6, true], [2, "a = [-3, 1, 9]\na.sort(key=abs)\nprint(a[1])", [-5, -3, -2, -1], 1, "按絕對值比較，元素本身仍保留負號。", -3, false], [2, "a = [-___, 1, 9]\na.sort(key=abs)\nprint(a[1])", [7, 4, 5, 8], 1, "按絕對值比較，元素本身仍保留負號。", -4, true], [3, "a = [3, 2, 9, 1]\nc = 0\nfor i in range(4):\n    for j in range(i):\n        if a[j] > a[i]:\n            c += 1\nprint(c)", [4, 7, 5, 6], 0, "每一對左大右小的元素構成一個逆序對。", 4, false], [3, "a = [6, 2, 9, 1]\nc = 0\nfor i in range(4):\n    for j in range(i):\n        if a[j] > a[i]:\n            c += 1\nprint(c)", [2, 4, 6, 3], 1, "每一對左大右小的元素構成一個逆序對。", 4, false], [3, "p = 3\na = [1, 4, 2, 7, 5]\nb = [x for x in a if x < p]\nprint(sum(b))", [2, 3, 6, 1], 1, "以 p 為快速排序的基準，只加總較小的一側。", 3, false], [3, "p = 6\na = [1, 4, 2, 7, 5]\nb = [x for x in a if x < p]\nprint(sum(b))", [15, 14, 10, 12], 3, "以 p 為快速排序的基準，只加總較小的一側。", 12, false], [3, "a = [3, 9]\nb = [1, 8]\ns = 0\nfor _ in range(2):\n    t = a if a[0] < b[0] else b\n    s += t.pop(0)\nprint(s)", [6, 5, 4, 3], 2, "合併兩個已排序串列，每次取兩個首項中較小者。", 4, false], [3, "a = [___, 9]\nb = [1, 8]\ns = 0\nfor _ in range(2):\n    t = a if a[0] < b[0] else b\n    s += t.pop(0)\nprint(s)", [8, 5, 7, 4], 1, "合併兩個已排序串列，每次取兩個首項中較小者。", 6, true]]], ["搜尋演算法", [[1, "a = list(range(10))\nprint(a.index(3))", [1, 2, 3, 4], 2, "從 0 開始搜尋，值與索引相同。", 3, false], [1, "a = list(range(10))\nprint(a.index(___))", [4, 5, 6, 7], 2, "從 0 開始搜尋，值與索引相同。", 6, true], [1, "a = [8, 3, 1, 3]\nprint(a.index(3))", [0, 4, 1, 2], 2, "index 只回傳第一次找到的位置。", 1, false], [1, "a = [8, 6, 1, 6]\nprint(a.index(6))", [1, 3, 4, 2], 0, "index 只回傳第一次找到的位置。", 1, false], [1, "a = list(range(1, 11))\nprint(a.index(3))", [4, 5, 3, 2], 3, "首項為 1，因此索引比搜尋值少 1。", 2, false], [1, "a = list(range(1, 11))\nprint(a.index(___))", [4, 5, 7, 8], 1, "首項為 1，因此索引比搜尋值少 1。", 4, true], [2, "c = 0\nfor x in range(10):\n    c += 1\n    if x == 3:\n        break\nprint(c)", [3, 7, 4, 6], 2, "線性搜尋從 0 起，命中那次也算一次比較。", 4, false], [2, "c = 0\nfor x in range(10):\n    c += 1\n    if x == ___:\n        break\nprint(c)", [4, 7, 5, 6], 3, "線性搜尋從 0 起，命中那次也算一次比較。", 7, true], [2, "i = 9\nwhile i >= 0 and i != 3:\n    i -= 1\nprint(9-i)", [6, 7, 9, 4], 0, "由尾端反向搜尋，計算向左移動的次數。", 6, false], [2, "i = 9\nwhile i >= 0 and i != ___:\n    i -= 1\nprint(9-i)", [5, 7, 4, 8], 0, "由尾端反向搜尋，計算向左移動的次數。", 4, true], [2, "a = list(range(0, 10, 2))\nx = 3\nprint(a.index(x) if x in a else -1)", [1, 2, -1, 0], 2, "只有偶數存在，找不到時回傳 -1。", -1, false], [2, "a = list(range(0, 10, 2))\nx = 6\nprint(a.index(x) if x in a else -1)", [5, 4, 3, 2], 2, "只有偶數存在，找不到時回傳 -1。", 3, false], [2, "lo, hi = 0, 8\nm = (lo+hi)//2\nif 3 > m:\n    lo = m+1\nelse:\n    hi = m-1\nprint(lo+hi)", [5, 2, 3, 1], 2, "中點是 4，依目標所在側排除中點並更新邊界。", 3, false], [2, "lo, hi = 0, 8\nm = (lo+hi)//2\nif 6 > m:\n    lo = m+1\nelse:\n    hi = m-1\nprint(lo+hi)", [14, 15, 13, 16], 2, "中點是 4，依目標所在側排除中點並更新邊界。", 13, false], [3, "a = list(range(10))\nl, r = 0, len(a)\nwhile l < r:\n    m = (l+r)//2\n    if a[m] < 3:\n        l = m+1\n    else:\n        r = m\nprint(l)", [6, 4, 5, 3], 3, "二分搜尋第一個大於或等於目標的位置，右界不包含在內。", 3, false], [3, "a = list(range(10))\nl, r = 0, len(a)\nwhile l < r:\n    m = (l+r)//2\n    if a[m] < ___:\n        l = m+1\n    else:\n        r = m\nprint(l)", [7, 8, 5, 4], 0, "二分搜尋第一個大於或等於目標的位置，右界不包含在內。", 7, true], [3, "a = [1, 3, 3, 5, 6, 6, 8]\nl, r = 0, len(a)\nwhile l < r:\n    m = (l+r)//2\n    if a[m] <= 3:\n        l = m+1\n    else:\n        r = m\nprint(l)", [5, 4, 3, 6], 2, "遇到相等值仍往右找，最後是第一個嚴格較大的位置。", 3, false], [3, "a = [1, 3, 3, 5, 6, 6, 8]\nl, r = 0, len(a)\nwhile l < r:\n    m = (l+r)//2\n    if a[m] <= 6:\n        l = m+1\n    else:\n        r = m\nprint(l)", [9, 6, 8, 7], 1, "遇到相等值仍往右找，最後是第一個嚴格較大的位置。", 6, false], [3, "l, r, c = 0, 8, 0\nwhile l <= r:\n    m = (l+r)//2\n    c += 1\n    if m == 3: break\n    if m < 3: l = m+1\n    else: r = m-1\nprint(c)", [5, 4, 3, 6], 1, "每取一次中點就計一次，直到中點等於目標。", 4, false], [3, "l, r, c = 0, 8, 0\nwhile l <= r:\n    m = (l+r)//2\n    c += 1\n    if m == 6: break\n    if m < 6: l = m+1\n    else: r = m-1\nprint(c)", [2, 4, 0, 3], 0, "每取一次中點就計一次，直到中點等於目標。", 2, false]]], ["全域與區域變數", [[1, "x = 3\ndef f():\n    x = 9\nf()\nprint(x)", [6, 1, 3, 2], 2, "函數內的賦值只建立區域變數。", 3, false], [1, "x = ___\ndef f():\n    x = 9\nf()\nprint(x)", [5, 8, 7, 4], 3, "函數內的賦值只建立區域變數。", 4, true], [1, "x = 9\ndef f(x):\n    return x+1\nprint(f(3))", [7, 6, 4, 3], 2, "參數 x 在函數內遮蔽全域同名變數。", 4, false], [1, "x = 9\ndef f(x):\n    return x+1\nprint(f(___))", [7, 4, 5, 6], 3, "參數 x 在函數內遮蔽全域同名變數。", 7, true], [1, "x = 3\ndef f():\n    return x*2\nprint(f())", [7, 5, 9, 6], 3, "函數內沒有重新賦值，可讀取全域 x。", 6, false], [1, "x = ___\ndef f():\n    return x*2\nprint(f())", [7, 8, 4, 5], 0, "函數內沒有重新賦值，可讀取全域 x。", 14, true], [2, "x = 3\ndef f():\n    global x\n    x += 2\nf()\nprint(x)", [5, 7, 4, 6], 0, "global 讓加法結果寫回全域變數。", 5, false], [2, "x = ___\ndef f():\n    global x\n    x += 2\nf()\nprint(x)", [5, 4, 7, 8], 1, "global 讓加法結果寫回全域變數。", 6, true], [2, "x = 3\ndef f(x):\n    x += 1\n    return x\nprint(f(x) + x)", [10, 5, 6, 7], 3, "區域 x 加 1，外面的整數保持原值。", 7, false], [2, "x = ___\ndef f(x):\n    x += 1\n    return x\nprint(f(x) + x)", [4, 5, 8, 7], 1, "區域 x 加 1，外面的整數保持原值。", 11, true], [2, "x = 3\ndef f(y=x):\n    return y\nx = 10\nprint(f())", [2, 3, 6, 4], 1, "預設參數在定義函數時就已取值。", 3, false], [2, "x = ___\ndef f(y=x):\n    return y\nx = 10\nprint(f())", [5, 7, 4, 6], 3, "預設參數在定義函數時就已取值。", 6, true], [2, "x = [3]\ndef f():\n    x.append(2)\nf()\nprint(sum(x))", [6, 4, 5, 8], 2, "修改串列內容不會重新綁定名稱。", 5, false], [2, "x = [___]\ndef f():\n    x.append(2)\nf()\nprint(sum(x))", [8, 7, 4, 5], 1, "修改串列內容不會重新綁定名稱。", 9, true], [3, "def f():\n    x = 3\n    def g():\n        nonlocal x\n        x += 3\n    g()\n    return x\nprint(f())", [7, 4, 6, 9], 2, "nonlocal 修改外層函數中的 x。", 6, false], [3, "def f():\n    x = ___\n    def g():\n        nonlocal x\n        x += 3\n    g()\n    return x\nprint(f())", [8, 7, 4, 5], 2, "nonlocal 修改外層函數中的 x。", 7, true], [3, "x = 3\ndef f():\n    return x\ndef g():\n    x = 8\n    return f()\nprint(g())", [6, 5, 2, 3], 3, "f 按定義位置尋找 x，讀不到呼叫者的區域變數。", 3, false], [3, "x = ___\ndef f():\n    return x\ndef g():\n    x = 8\n    return f()\nprint(g())", [7, 6, 5, 4], 1, "f 按定義位置尋找 x，讀不到呼叫者的區域變數。", 6, true], [3, "x = 3\na = [x*x for x in range(4)]\nprint(x + a[-1])", [14, 12, 11, 13], 1, "Python 3 的串列推導式有自己的作用域，外部 x 保持原值。", 12, false], [3, "x = ___\na = [x*x for x in range(4)]\nprint(x + a[-1])", [5, 4, 8, 7], 1, "Python 3 的串列推導式有自己的作用域，外部 x 保持原值。", 13, true]]], ["函數與遞迴", [[1, "def f(x):\n    return x*3\nprint(f(3))", [9, 7, 12, 8], 0, "回傳參數的三倍。", 9, false], [1, "def f(x):\n    return x*3\nprint(f(___))", [5, 4, 7, 6], 3, "回傳參數的三倍。", 18, true], [1, "def f(x, y=2):\n    return x-y\nprint(f(3))", [0, 4, 1, 2], 2, "省略第二個參數時使用 2。", 1, false], [1, "def f(x, y=2):\n    return x-y\nprint(f(___))", [7, 5, 4, 8], 0, "省略第二個參數時使用 2。", 5, true], [1, "def f(x):\n    return x+2\nprint(f(f(3)))", [8, 10, 7, 5], 2, "先算內層，每次呼叫都加 2。", 7, false], [1, "def f(x):\n    return x+2\nprint(f(f(___)))", [5, 4, 8, 7], 0, "先算內層，每次呼叫都加 2。", 9, true], [2, "def f(n):\n    if n == 0: return 0\n    return n + f(n-1)\nprint(f(3))", [8, 6, 5, 9], 1, "每次減 1，回傳時把 1 到 n 累加。", 6, false], [2, "def f(n):\n    if n == 0: return 0\n    return n + f(n-1)\nprint(f(___))", [4, 5, 6, 7], 2, "每次減 1，回傳時把 1 到 n 累加。", 21, true], [2, "def f(n):\n    if n <= 1: return 1\n    return n*f(n-1)\nprint(f(3))", [6, 9, 4, 7], 0, "到 1 停止，再逐層乘回去得到階乘。", 6, false], [2, "def f(n):\n    if n <= 1: return 1\n    return n*f(n-1)\nprint(f(___))", [7, 4, 5, 8], 0, "到 1 停止，再逐層乘回去得到階乘。", 5040, true], [2, "def f(n):\n    if n == 0: return 1\n    return 2*f(n-1)\nprint(f(3))", [8, 11, 6, 9], 0, "從 1 開始，每層回傳時乘 2。", 8, false], [2, "def f(n):\n    if n == 0: return 1\n    return 2*f(n-1)\nprint(f(___))", [5, 4, 7, 6], 3, "從 1 開始，每層回傳時乘 2。", 64, true], [2, "def f(*a):\n    return sum(a)-len(a)\nprint(f(1, 3, 4))", [4, 3, 5, 8], 2, "三個引數收進元組，總和扣掉項目數。", 5, false], [2, "def f(*a):\n    return sum(a)-len(a)\nprint(f(1, ___, 4))", [6, 4, 7, 5], 0, "三個引數收進元組，總和扣掉項目數。", 8, true], [3, "def f(n):\n    if n < 2: return n\n    return f(n-1)+f(n-2)\nprint(f(3))", [0, 2, 1, 3], 1, "從 0、1 起，每一項等於前兩項之和。", 2, false], [3, "def f(n):\n    if n < 2: return n\n    return f(n-1)+f(n-2)\nprint(f(___))", [5, 4, 7, 6], 3, "從 0、1 起，每一項等於前兩項之和。", 8, true], [3, "def f(n):\n    if n < 2: return 1\n    return 1+f(n//2)\nprint(f(3))", [1, 0, 2, 5], 2, "每次整除 2，最底層也計一次。", 2, false], [3, "def f(n):\n    if n < 2: return 1\n    return 1+f(n//2)\nprint(f(6))", [3, 2, 1, 4], 0, "每次整除 2，最底層也計一次。", 3, false], [3, "def f(a):\n    if not a: return 0\n    return a[0]-f(a[1:])\nprint(f([3, 2, 1]))", [2, 3, 4, 1], 0, "從空串列的 0 往回算，先算 1 減 0，再算 2 減該結果。", 2, false], [3, "def f(a):\n    if not a: return 0\n    return a[0]-f(a[1:])\nprint(f([___, 2, 1]))", [8, 4, 7, 5], 2, "從空串列的 0 往回算，先算 1 減 0，再算 2 減該結果。", 6, true]]]];
const limits=[0,30,50,80], levels=['','簡單','中等','困難'];
let root,phase='home',mode=-1,deck,q,pos,score,hp,endAt,historyLog=[],clockNode,bar;
const css=`
body{margin:0;background:#10162b}
#pyquiz{--mint:#69efcb;max-width:960px;margin:auto;padding:clamp(12px,3vw,30px);color:#f3f5ff;font:clamp(19px,2.2vw,23px)/1.5 system-ui,sans-serif;overflow-wrap:anywhere}
#pyquiz *{box-sizing:border-box}
#pyquiz header,.spread{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
#pyquiz header{font:bold 18px monospace;letter-spacing:1px;color:var(--mint);margin:6px 0 20px}
#pyquiz h1{font-size:clamp(32px,6vw,52px);margin:0;letter-spacing:-1px}
#pyquiz h2{font-size:1.2em;margin:14px 0 10px}
#pyquiz p{margin:8px 0;color:#c3cee7}
#pyquiz button{font:inherit;font-weight:650;cursor:pointer;touch-action:manipulation;border:1px solid #435172;border-radius:13px;padding:13px;background:#202d4c;color:inherit;text-align:left;min-height:48px}
#pyquiz button:focus-visible{outline:3px solid #ffda7d;outline-offset:2px}
@media(hover:hover){#pyquiz button:hover:enabled{border-color:var(--mint);transform:translateY(-1px)}}
#pyquiz .grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}
#pyquiz .main,#pyquiz .yes{background:var(--mint);color:#092a2b;border-color:transparent}
#pyquiz .main{width:100%;text-align:center;margin:10px 0}
#pyquiz .no{background:#742e49;border-color:#ff91a7}
#pyquiz .box{background:#192441;border:1px solid #34415e;padding:16px;border-radius:16px;margin:12px 0}
#pyquiz pre{font:clamp(17px,2.6vw,23px)/1.55 Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere;overflow:auto;background:#090f20;padding:14px;border-radius:14px;color:#adf7e6;tab-size:4;margin:10px 0}
#pyquiz small{font: bold 16px monospace;opacity:.8;margin-right:10px}
#pyquiz .gold{color:#ffda7d}
#pyquiz .pink{color:#ff8caa}
#pyquiz .track{height:6px;background:#34415e;border-radius:6px;margin:10px 0 16px;overflow:hidden}
#pyquiz .track div{height:100%;background:var(--mint)}
#pyquiz .answer{font: bold clamp(23px,3vw,28px) monospace}
#pyquiz summary{cursor:pointer;padding:8px 0}
@media(max-width:600px){#pyquiz .topics{grid-template-columns:1fr}#pyquiz .grid{gap:7px}#pyquiz button{padding:10px}#pyquiz pre{padding:9px}#pyquiz header{margin-bottom:12px}}

#pyquiz .answer{min-width:0;text-align:center;padding:12px 4px}
#pyquiz .answer small{margin-right:6px}
#pyquiz .playarea{min-width:0}
@media(max-width:600px){
 #pyquiz{padding:12px}
 #pyquiz header{font-size:16px;letter-spacing:0}
 #pyquiz .times{display:grid;grid-template-columns:1fr;padding:12px}
 #pyquiz .times span{word-spacing:5px}
 #pyquiz .box{padding:12px}
 #pyquiz .answer{min-height:56px}
}
@media(orientation:landscape) and (max-height:560px) and (min-width:540px){
 #pyquiz{padding:8px 14px;font-size:19px}
 #pyquiz header{margin:0 0 6px;font-size:16px}
 #pyquiz:has(.playarea) header{display:none}
 #pyquiz .track{margin:4px 0 6px}
 #pyquiz h2{font-size:21px;margin:4px 0}
 #pyquiz .playarea{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(202px,1fr);gap:12px;align-items:start}
 #pyquiz .playarea .grid{margin:0;gap:7px;position:sticky;top:6px;grid-template-columns:repeat(2,minmax(0,1fr))}
 #pyquiz pre{margin:0;padding:10px;font-size:clamp(17px,2.2vw,20px);line-height:1.4}
 #pyquiz .answer{font-size:23px;min-height:56px}
 #pyquiz .answer small{display:block;font-size:15px}
 #pyquiz button{padding:8px}
 #pyquiz #quit{margin-top:8px}
 #pyquiz .topics{grid-template-columns:1fr 1fr}
 #pyquiz .times{display:flex}
}
`;
function setup(){
 let viewport=document.querySelector('meta[name="viewport"]');
 if(!viewport){
  viewport=document.createElement('meta');
  viewport.name='viewport';document.head.appendChild(viewport);
 }
 if(!viewport.content.includes('width=device-width'))viewport.content='width=device-width, initial-scale=1';
 noCanvas();
 createElement('style',css);
 root=createDiv('').id('pyquiz').elt;
 try{historyLog=JSON.parse(localStorage.getItem('pyquiz-v1')||'[]')}catch{}
 home();
}
function show(html){
 root.innerHTML='<header><span>❯_ PY / QUEST</span><span>最高分 '+best()+'</span></header>'+html;
 window.scrollTo(0,0);
}
function best(){return Math.max(0,...historyLog.map(a=>a[1]))}
function title(i){return i<0?'綜合挑戰':topics[i][0]}
function bind(id,fn){root.querySelector('#'+id).onclick=fn}
function home(){
 phase='home';
 show(`<h1>Python 闖關練習</h1>
 <p>每局 3 顆心 · 答對 +10 分 · 答錯或超時 −1 顆心</p>
 <div class="box spread gold times"><span>★ 簡單 30 秒</span><span>★★ 中等 50 秒</span><span>★★★ 困難 80 秒</span></div>
 <form id="mix">
 <label class="spread">綜合挑戰題數（1–200 題）
 <input id="count" type="number" inputmode="numeric" min="1" max="200" step="1" required value="30" style="width:6em;padding:10px;border:1px solid #69efcb;border-radius:10px;background:#202d4c;color:white;font:inherit"></label>
 <button class="main" type="submit">開始隨機綜合挑戰 →</button>
 </form>
 <h2>主題練習 <small>每組 20 題</small></h2>
 <div class="grid topics">${topics.map(([t],i)=>`<button id="t${i}"><small>${String(i+1).padStart(2,'0')}</small>${t}</button>`).join('')}</div>
 <p>按 1–4 作答，Enter 繼續。也可用 Tab 選擇按鈕。</p>
 <details><summary>本機成績紀錄（${historyLog.length}）</summary>${records()}</details>`);
 root.querySelector('#mix').onsubmit=e=>{
  e.preventDefault();
  start(-1,root.querySelector('#count').valueAsNumber);
 };
 topics.forEach((_,i)=>bind('t'+i,()=>start(i)));
}
function records(){return historyLog.slice(0,20).map(([m,s,d])=>`<p>${title(m)} · ${s} 分　${new Date(d).toLocaleDateString()}</p>`).join('')||'尚無紀錄'}
function start(m,count=30){
 if(m<0&&(!Number.isInteger(count)||count<1||count>200))return;
 mode=m;score=0;hp=3;pos=0;
 deck=topics.flatMap(([_,rows],i)=>m<0||i===m?rows.map(r=>[...r,i]):[]);
 for(let i=deck.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];
 }
 if(m<0)deck=deck.slice(0,count);
 else deck.sort((a,b)=>a[0]-b[0]);
 next();
}
function next(){
 if(!hp||pos===deck.length)return finish();
 q=deck[pos++];phase='play';render();
 endAt=performance.now()+limits[q[0]]*1000;
}
function render(pick){
 const [lv,code,choices,key,why,out,blank,topic]=q,live=phase==='play';
 show(`<div class="spread"><strong>${title(topic)} · ${pos}/${deck.length}</strong><b><span class="pink">${'♥'.repeat(hp)+'♡'.repeat(3-hp)}</span>　${score} 分</b></div>
 <div class="spread"><span class="gold">${'★'.repeat(lv)} ${levels[lv]}</span><b id="clock">${live?limits[lv]+' 秒':'已作答'}</b></div>
 <div class="track"><div id="bar"></div></div>
 <h2>${blank?'填入 ___，讓程式輸出 '+out:'這段 Python 會輸出什麼？'}</h2>
 <section class="playarea"><pre></pre><div class="grid">${choices.map((v,i)=>`<button id="a${i}" class="answer ${live?'':i===key?'yes':i===pick?'no':''}" ${live?'':'disabled'}><small>[${i+1}]</small>${v}</button>`).join('')}</div></section>
 ${live?'<button id="quit">結束本局</button>':`<div class="box" role="status"><strong>${pick===key?'答對了！ +10 分':(pick<0?'時間到':'答錯了')+' −1 ♥'}　正解 ${choices[key]}</strong><p>${why} 程式輸出 ${out}。</p></div><button class="main" id="next">${hp&&pos<deck.length?'下一題':'查看成績'}　↵</button>`}`);
 root.querySelector('pre').textContent=code;
 clockNode=root.querySelector('#clock');bar=root.querySelector('#bar');
 if(live){
  choices.forEach((_,i)=>bind('a'+i,()=>answer(i)));
  bind('quit',()=>{if(performance.now()>=endAt)answer(-1);else finish()});
 }else root.querySelector('#next').onclick=next;
}
function answer(i){
 if(phase!=='play')return;
 if(performance.now()>=endAt)i=-1;
 phase='review';if(i===q[3])score+=10;else hp--;
 render(i);
 root.querySelector('#next').focus({preventScroll:true});
 root.querySelector('#next').scrollIntoView({block:'nearest'});
}
function draw(){
 if(phase!=='play')return;
 const ms=endAt-performance.now();
 if(ms<=0)return answer(-1);
 clockNode.textContent=Math.ceil(ms/1000)+' 秒';
 bar.style.width=100*ms/(limits[q[0]]*1000)+'%';
 if(ms<6000)bar.style.background='#ff8caa';
}
function finish(){
 const done=pos-(phase==='play'?1:0);
 phase='done';
 historyLog.unshift([mode,score,Date.now()]);
 try{localStorage.setItem('pyquiz-v1',JSON.stringify(historyLog))}catch{}
 show(`<p>${title(mode)} · ${!hp?'愛心用完了':done===deck.length?'挑戰完成！':'本局結束'}</p><h1>${score} 分</h1>
 <div class="box">答對 ${score/10} 題 ／ 已作答 ${done} 題</div>
 <button class="main" id="again">再玩一次</button><button id="home">回到主選單</button>
 <h2>最近成績</h2>${records()}`);
 bind('again',()=>start(mode,deck.length));bind('home',home);
}
function keyPressed(e){
 if(e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;
 if(phase==='play'&&/^[1-4]$/.test(e.key)){answer(Number(e.key)-1);return false}
 if(phase==='review'&&e.key==='Enter'){next();return false}
}

