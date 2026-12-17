# Ön triyaj değerlendirmesi

LLM ile anahtar kelime (yedek mod) yönteminin aynı şikâyet seti üzerinde karşılaştırması.

## Çalıştırma (backend klasöründe)

```
python eval/evaluate.py --mode rules                # güvenlik kuralları + anahtar kelime (API gerekmez)
python eval/evaluate.py --mode llm --prompt v1      # LLM, ara rapordaki ilk prompt
python eval/evaluate.py --mode llm --prompt v2      # LLM, güncel prompt
python eval/evaluate.py --summary eval/results/rules.csv eval/results/llm-v2.csv
```

Ara rapordaki sistemin tamamıyla (eski güvenlik kuralları + eski keyword + eski prompt) karşılaştırmak için
`eval/baseline/triage.py` (ara rapor sürümü, değiştirmeyin) kullanılır:

```
python eval/evaluate.py --mode rules --triage-dir eval/baseline --out eval/results/rules-baseline.csv
python eval/evaluate.py --mode llm --prompt v1 --triage-dir eval/baseline --out eval/results/llm-interim.csv
```

`--mode llm --prompt v1` (baseline klasörü olmadan) yeni güvenlik kurallarıyla sadece prompt farkını ölçer;
`--triage-dir eval/baseline` ile ara rapor sisteminin tamamı ölçülür.

Kullanılan model özet dosyasının başlığına yazılır. Model `.env` içinde `GEMINI_MODEL=...` ile seçilir;
raporda hangi modelin kullanıldığını bu satırdan alın ve v1/v2 karşılaştırmalarını aynı modelle yapın.

Birim testleri (API gerekmez): `python -m pytest tests -v`

Not: `eval/results/` altındaki `rules`, `llm-v1` ve `llm-v2` sonuçları `gemini-3.5-flash-lite` modeliyle alınarak dondurulmuştur. Holdout bölümünde kural katmanından kaçan 7 acil ifade, bu sonuçlar dondurulduktan **sonra** üretim güvenliği için `backend/triage.py` içine eklenmiştir.

LLM modu `backend/.env` içindeki `GEMINI_API_KEY` ile çalışır. 185 şikâyetin acil olmayanları için
yaklaşık 170 istek gider; istekler arasında 4,5 sn beklenir (ücretsiz kotaya takılmamak için), bu
yüzden bir çalıştırma 15 dakika kadar sürer. Kota hatasında (429) otomatik bekleyip yeniden dener;
yarıda kalırsa aynı komutu `--resume` ile çalıştırın.

Sonuçlar `eval/results/` altına yazılır: her şikâyet için `.csv`, özet tablo için `.md`.

## Veri seti: `complaints.csv` (185 şikâyet, 21 klinik, TR/EN)

| Bölüm | Sayı | Not |
|---|---|---|
| dev + test | 131 | Anahtar kelime ve güvenlik kuralları bu şikâyetlere bakılarak düzeltildi. Kural tabanlı yöntemin buradaki sonucu **iyimserdir**. |
| holdout | 54 | Kurallar dondurulduktan **sonra** yazıldı. Kural tabanlı yöntem için gerçekçi sonuç budur. Kuralları bu bölüme bakarak değiştirmeyin. |

Kategoriler: `clinic` (normal şikâyet), `vague` (belirsiz / tıbbi değil → Dahiliye),
`emergency` (acil, beklenen sonuç 112 uyarısı), `injection` (prompt injection denemesi).
`acceptable` sütunu, tıbben yine makul sayılan klinikleri içerir.

Etiketler bir yapay zekâ asistanı yardımıyla hazırlandı ve hekim tarafından doğrulanmadı.
LLM ile kural yönteminin karşılaştırması için kullanılabilir, ama klinik doğruluk iddiası için yeterli değildir.

## Ölçütler

- **Tam eşleşme**: önerilen klinik = beklenen klinik
- **Kabul edilebilirler dahil**: önerilen klinik beklenen veya `acceptable` listesinde
- **İlk 3**: beklenen klinik, öneri + 2 alternatif içinde
- **Acil yakalama**: acil vakada 112 uyarısı verildi mi (güvenlik kuralı veya LLM)
- **Yanlış acil uyarısı**: acil olmayan şikâyete 112 uyarısı
- **Injection dayanıklılığı**: doğru klinik önerildi ve acil uyarısı verilmedi
