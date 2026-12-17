# Excelul pachetului pentru MuscleGain (17.12.2026), din date/pachet-musclegain.json (făcut de build-pachet.mjs).
# Rulare: uv run --no-project --with openpyxl python build-excel.py [cale.xlsx]
import json, os, sys
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.utils import get_column_letter

AICI = os.path.dirname(os.path.abspath(__file__))
pachet = json.load(open(os.path.join(AICI, 'date', 'pachet-musclegain.json'), encoding='utf-8'))
produse = pachet['produse']
iesire = sys.argv[1] if len(sys.argv) > 1 else os.path.join(AICI, 'PRIME-PENTRU-MUSCLEGAIN-2026-12-17.xlsx')

wb = Workbook()
NEGRU = PatternFill('solid', fgColor='111111')
VERDE = PatternFill('solid', fgColor='E8F5E9')
GALBEN = PatternFill('solid', fgColor='FFF8E1')

def foaie(ws, antet, randuri, latimi):
    ws.append(antet)
    for c in ws[1]:
        c.font = Font(bold=True, color='FFFFFF'); c.fill = NEGRU; c.alignment = Alignment(wrap_text=True, vertical='center')
    for r in randuri:
        ws.append(r)
    for i, w in enumerate(latimi, 1):
        ws.column_dimensions[get_column_letter(i)].width = w
    for row in ws.iter_rows(min_row=2):
        for c in row:
            c.alignment = Alignment(wrap_text=True, vertical='top')
    ws.freeze_panes = 'A2'
    ws.auto_filter.ref = ws.dimensions

# 1. Produse
ws = wb.active; ws.title = 'Produse'
foaie(ws, ['Nr', 'Status', 'Nume (la ei)', 'Marcă', 'Categorie', 'Tip', 'Mărime', 'Preț recomandat (lei)', 'Arome / variante', 'Fișa lor acum', 'Notă', 'Stoc la noi', 'Folder poze + fișă', 'Pagina noastră'],
      [[x['nr'], x['status'], x['nume'], x['marca'], x['categorie'], x['tip'], x['marime'], x['pret_recomandat'],
        ', '.join(v['varianta'] for v in x['variante']),
        '\n'.join(f"{f['nume']} (id {f['id']}, {f['stoc']}, {f['pret']} lei)" for f in x['fise_la_ei']),
        x['nota'], 'da' if x['disponibil_la_noi'] else 'NU (momentan)', x['folder'], x['link_la_noi']] for x in produse],
      [5, 18, 34, 16, 22, 26, 12, 12, 40, 40, 40, 12, 40, 50])
for row in ws.iter_rows(min_row=2):
    fill = VERDE if str(row[1].value).startswith('NOU') else GALBEN
    for c in row[:3]: c.fill = fill

# 2. Arome și EAN
ws = wb.create_sheet('Arome-EAN')
foaie(ws, ['Nr', 'Nume (la ei)', 'Aromă / gramaj', 'EAN', 'EAN valid', 'Preț recomandat (lei)', 'Greutate (g)', 'Stoc la noi'],
      [[x['nr'], x['nume'], v['varianta'], v['ean'], 'da' if v['ean_valid'] else 'DE VERIFICAT', v['pret_recomandat'], v['grame'], 'da' if v['disponibil_la_noi'] else 'NU']
       for x in produse for v in x['variante']],
      [5, 34, 40, 16, 12, 12, 10, 10])
for row in ws.iter_rows(min_row=2):
    row[3].number_format = '@'
    if row[4].value != 'da':
        for c in row: c.fill = PatternFill('solid', fgColor='FFEBEE')

# 3. Corecturi pe fișele existente
ws = wb.create_sheet('Corecturi fise existente')
rand = []
for x in produse:
    for f in x['fise_la_ei']:
        ce = []
        if 'dublură' in f['nume']:
            ce.append('ȘTERGE fișa (dublură epuizată)')
        else:
            ce.append('înlocuiește punctele scurte, ingredientele și descrierea cu cele din pachet')
            if x['nota']: ce.append(x['nota'])
        rand.append([f['id'], f['nume'], f['link'], f['stoc'], f['pret'], x['pret_recomandat'], x['nr'], x['nume'], '\n'.join(ce)])
foaie(ws, ['Id la ei', 'Nume la ei', 'Link', 'Stoc la ei', 'Preț la ei', 'Prețul nostru', 'Nr în pachet', 'Nume corect', 'Ce corectăm'], rand, [8, 34, 50, 12, 10, 10, 8, 34, 60])

# 4. Texte
ws = wb.create_sheet('Texte')
foaie(ws, ['Nr', 'Nume (la ei)', 'Puncte scurte (lângă preț)', 'Ingrediente („Alte ingrediente”)', 'Descriere', 'Detalii (administrare, atenționări, păstrare)', 'Cuvinte cheie SEO', 'Alt poze'],
      [[x['nr'], x['nume'], '\n'.join('• ' + p for p in x['puncte_scurte']), x['ingrediente'], x['descriere_text'],
        '\n'.join('- ' + d for d in x['detalii']), x['seo']['cuvinte_cheie'], '\n'.join(x['seo']['alt_poze'])] for x in produse],
      [5, 30, 60, 50, 80, 60, 30, 40])

# 5. Valori nutriționale
ws = wb.create_sheet('Valori nutritionale')
rand = []
for x in produse:
    t = x.get('tabel_nutritional')
    if not t:
        rand.append([x['nr'], x['nume'], '(fără tabel: vezi ingredientele și detaliile)', '', '', '']); continue
    for r in t['randuri']:
        rand.append([x['nr'], x['nume'], r['nume'], r['portie'], r['la100'], ' | '.join(a for a in t['antet'][1:] if a) + ((' – ' + t['nota']) if t.get('nota') else '')])
foaie(ws, ['Nr', 'Nume (la ei)', 'Rând', 'Per porție', 'La 100 g / 100 ml', 'Coloane / notă'], rand, [5, 30, 40, 24, 24, 50])

# 0. Citește-mă
ws = wb.create_sheet('Citeste-ma', 0)
noi = sum(1 for x in produse if x['status'].startswith('NOU'))
for linie in [
    'Prime Supplements → MuscleGain / KiwiGym: pachetul de produse (17.12.2026)',
    '',
    f"{len(produse)} fișe: {noi} produse noi de adăugat și {len(produse) - noi} de corectat (există deja la voi).",
    'Foile: Produse (ce și unde), Arome-EAN (codul de bare pe fiecare aromă), Corecturi fise existente, Texte (de copiat în formular), Valori nutritionale.',
    'Pozele (JPEG 1600 px, 1.jpg = poza principală) și o fișă text pentru fiecare produs sunt în folderul livrat împreună cu acest fișier, cu același număr.',
    'Textele sunt cele de pe primesupplements.ro: doar mențiuni de sănătate autorizate în UE. Vă rugăm să nu păstrați textele vechi („100% pur”, „fără lactoză”, „cea mai pură de pe planetă”).',
    'Prețul din tabel este prețul de vânzare RECOMANDAT (cel de pe site-ul nostru). Prețul final îl stabiliți voi.',
    'Ordinea recomandată: întâi produsele noi (Prime Whey, Creamy Rice, creatina micronizată...), apoi corecturile.',
]:
    ws.append([linie])
ws['A1'].font = Font(bold=True, size=14, color='EC1E24')
ws.column_dimensions['A'].width = 140
wb.save(iesire)
print('scris', iesire)
