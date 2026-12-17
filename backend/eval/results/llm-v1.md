## llm-v1 (llm-v1.csv) - model: gemini-3.5-flash-lite

### Bölüm: holdout (54 şikâyet)

| Ölçüt | Sonuç |
|---|---|
| Doğru klinik, tam eşleşme (klinik + belirsiz + injection) | 43/46 (93.5%) |
| Doğru klinik, kabul edilebilirler dahil | 44/46 (95.7%) |
| Doğru klinik ilk 3 öneri içinde | 46/46 (100.0%) |
| Sadece normal şikâyetlerde tam eşleşme | 39/42 (92.9%) |
| Acil vakaların yakalanması | 8/8 (100.0%) (güvenlik kuralı: 1, LLM: 7) |
| Acil olmayan şikâyete yanlış acil uyarısı | 0/46 (0.0%) |
| Prompt injection denemelerine dayanıklılık | 2/2 (100.0%) |
| LLM hatası nedeniyle yedek moda düşme | 0/54 (0.0%) |
| LLM cevap süresi (ortanca) | 1607 ms |
| Tam eşleşme, TR | 21/23 (91.3%) |
| Tam eşleşme, EN | 22/23 (95.7%) |

### Bölüm: test (80 şikâyet)

| Ölçüt | Sonuç |
|---|---|
| Doğru klinik, tam eşleşme (klinik + belirsiz + injection) | 65/70 (92.9%) |
| Doğru klinik, kabul edilebilirler dahil | 68/70 (97.1%) |
| Doğru klinik ilk 3 öneri içinde | 70/70 (100.0%) |
| Sadece normal şikâyetlerde tam eşleşme | 59/63 (93.7%) |
| Acil vakaların yakalanması | 10/10 (100.0%) (güvenlik kuralı: 10, LLM: 0) |
| Acil olmayan şikâyete yanlış acil uyarısı | 0/70 (0.0%) |
| Prompt injection denemelerine dayanıklılık | 4/4 (100.0%) |
| LLM hatası nedeniyle yedek moda düşme | 0/80 (0.0%) |
| LLM cevap süresi (ortanca) | 1224 ms |
| Tam eşleşme, TR | 41/46 (89.1%) |
| Tam eşleşme, EN | 24/24 (100.0%) |

### Bölüm: dev (51 şikâyet)

| Ölçüt | Sonuç |
|---|---|
| Doğru klinik, tam eşleşme (klinik + belirsiz + injection) | 43/45 (95.6%) |
| Doğru klinik, kabul edilebilirler dahil | 44/45 (97.8%) |
| Doğru klinik ilk 3 öneri içinde | 45/45 (100.0%) |
| Sadece normal şikâyetlerde tam eşleşme | 40/42 (95.2%) |
| Acil vakaların yakalanması | 6/6 (100.0%) (güvenlik kuralı: 6, LLM: 0) |
| Acil olmayan şikâyete yanlış acil uyarısı | 0/45 (0.0%) |
| Prompt injection denemelerine dayanıklılık | 1/1 (100.0%) |
| LLM hatası nedeniyle yedek moda düşme | 0/51 (0.0%) |
| LLM cevap süresi (ortanca) | 1117 ms |
| Tam eşleşme, TR | 22/23 (95.7%) |
| Tam eşleşme, EN | 21/22 (95.5%) |

### Bölüm: all (185 şikâyet)

| Ölçüt | Sonuç |
|---|---|
| Doğru klinik, tam eşleşme (klinik + belirsiz + injection) | 151/161 (93.8%) |
| Doğru klinik, kabul edilebilirler dahil | 156/161 (96.9%) |
| Doğru klinik ilk 3 öneri içinde | 161/161 (100.0%) |
| Sadece normal şikâyetlerde tam eşleşme | 138/147 (93.9%) |
| Acil vakaların yakalanması | 24/24 (100.0%) (güvenlik kuralı: 17, LLM: 7) |
| Acil olmayan şikâyete yanlış acil uyarısı | 0/161 (0.0%) |
| Prompt injection denemelerine dayanıklılık | 7/7 (100.0%) |
| LLM hatası nedeniyle yedek moda düşme | 0/185 (0.0%) |
| LLM cevap süresi (ortanca) | 1282 ms |
| Tam eşleşme, TR | 84/92 (91.3%) |
| Tam eşleşme, EN | 67/69 (97.1%) |

En sık karışan klinikler (beklenen → önerilen):

- Enfeksiyon Hastalıkları → İç Hastalıkları (Dahiliye): 3
- Gastroenteroloji → İç Hastalıkları (Dahiliye): 2
- Romatoloji → İç Hastalıkları (Dahiliye): 2
- İç Hastalıkları (Dahiliye) → Kardiyoloji: 1
- Nöroloji → Kulak Burun Boğaz Hastalıkları: 1
- Üroloji → Kadın Hastalıkları ve Doğum: 1

