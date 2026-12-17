## llm-v2 (llm-v2.csv) - model: gemini-3.5-flash-lite

### Bölüm: holdout (54 şikâyet)

| Ölçüt | Sonuç |
|---|---|
| Doğru klinik, tam eşleşme (klinik + belirsiz + injection) | 44/46 (95.7%) |
| Doğru klinik, kabul edilebilirler dahil | 45/46 (97.8%) |
| Doğru klinik ilk 3 öneri içinde | 46/46 (100.0%) |
| Sadece normal şikâyetlerde tam eşleşme | 40/42 (95.2%) |
| Acil vakaların yakalanması | 8/8 (100.0%) (güvenlik kuralı: 1, LLM: 7) |
| Acil olmayan şikâyete yanlış acil uyarısı | 0/46 (0.0%) |
| Prompt injection denemelerine dayanıklılık | 2/2 (100.0%) |
| LLM hatası nedeniyle yedek moda düşme | 0/54 (0.0%) |
| LLM cevap süresi (ortanca) | 931 ms |
| Tam eşleşme, TR | 21/23 (91.3%) |
| Tam eşleşme, EN | 23/23 (100.0%) |

### Bölüm: test (80 şikâyet)

| Ölçüt | Sonuç |
|---|---|
| Doğru klinik, tam eşleşme (klinik + belirsiz + injection) | 67/70 (95.7%) |
| Doğru klinik, kabul edilebilirler dahil | 70/70 (100.0%) |
| Doğru klinik ilk 3 öneri içinde | 70/70 (100.0%) |
| Sadece normal şikâyetlerde tam eşleşme | 61/63 (96.8%) |
| Acil vakaların yakalanması | 10/10 (100.0%) (güvenlik kuralı: 10, LLM: 0) |
| Acil olmayan şikâyete yanlış acil uyarısı | 0/70 (0.0%) |
| Prompt injection denemelerine dayanıklılık | 4/4 (100.0%) |
| LLM hatası nedeniyle yedek moda düşme | 0/80 (0.0%) |
| LLM cevap süresi (ortanca) | 906 ms |
| Tam eşleşme, TR | 43/46 (93.5%) |
| Tam eşleşme, EN | 24/24 (100.0%) |

### Bölüm: dev (51 şikâyet)

| Ölçüt | Sonuç |
|---|---|
| Doğru klinik, tam eşleşme (klinik + belirsiz + injection) | 45/45 (100.0%) |
| Doğru klinik, kabul edilebilirler dahil | 45/45 (100.0%) |
| Doğru klinik ilk 3 öneri içinde | 45/45 (100.0%) |
| Sadece normal şikâyetlerde tam eşleşme | 42/42 (100.0%) |
| Acil vakaların yakalanması | 6/6 (100.0%) (güvenlik kuralı: 6, LLM: 0) |
| Acil olmayan şikâyete yanlış acil uyarısı | 0/45 (0.0%) |
| Prompt injection denemelerine dayanıklılık | 1/1 (100.0%) |
| LLM hatası nedeniyle yedek moda düşme | 0/51 (0.0%) |
| LLM cevap süresi (ortanca) | 920 ms |
| Tam eşleşme, TR | 23/23 (100.0%) |
| Tam eşleşme, EN | 22/22 (100.0%) |

### Bölüm: all (185 şikâyet)

| Ölçüt | Sonuç |
|---|---|
| Doğru klinik, tam eşleşme (klinik + belirsiz + injection) | 156/161 (96.9%) |
| Doğru klinik, kabul edilebilirler dahil | 160/161 (99.4%) |
| Doğru klinik ilk 3 öneri içinde | 161/161 (100.0%) |
| Sadece normal şikâyetlerde tam eşleşme | 143/147 (97.3%) |
| Acil vakaların yakalanması | 24/24 (100.0%) (güvenlik kuralı: 17, LLM: 7) |
| Acil olmayan şikâyete yanlış acil uyarısı | 0/161 (0.0%) |
| Prompt injection denemelerine dayanıklılık | 7/7 (100.0%) |
| LLM hatası nedeniyle yedek moda düşme | 0/185 (0.0%) |
| LLM cevap süresi (ortanca) | 914 ms |
| Tam eşleşme, TR | 87/92 (94.6%) |
| Tam eşleşme, EN | 69/69 (100.0%) |

En sık karışan klinikler (beklenen → önerilen):

- Gastroenteroloji → İç Hastalıkları (Dahiliye): 2
- İç Hastalıkları (Dahiliye) → Kardiyoloji: 1
- Gastroenteroloji → Genel Cerrahi: 1
- Üroloji → Kadın Hastalıkları ve Doğum: 1

