import os
import shutil
import fitz # PyMuPDF
from PIL import Image, ImageDraw, ImageFont

workspace = r'c:\Users\moham\Downloads\Mohamed Slimani — Votre site web pour agence de voyage_files'
flyer_dir = r'c:\Users\moham\Downloads\parfait voyage flyer'
qr_src = r'C:\Users\moham\Downloads\qr code stepping stones.png'
p2_src = r'C:\Users\moham\Downloads\flyer\page-2.png'
p5_src = r'C:\Users\moham\Downloads\flyer\page-5.png'

print('--- 1. Processing Page 2 ---')
im_p2 = Image.open(p2_src).convert('RGB')
print(f'Page 2 loaded: {im_p2.size}')

print('--- 2. Processing Page 5 ---')
im_p5 = Image.open(p5_src).convert('RGB')
bg_color = (248, 249, 245)
text_color = (28, 35, 49)

# Clean white patches in contact section
pixels = im_p5.load()
for y in range(280, 850):
    for x in range(50, 1500):
        r, g, b = pixels[x, y]
        if r > 249 and g > 249 and b > 249:
            pixels[x, y] = bg_color

draw = ImageDraw.Draw(im_p5)
# Email: steppingstonesdev.contact@gmail.com
draw.rectangle([75, 318, 1400, 475], fill=bg_color)
font_email = ImageFont.truetype(r'C:\Windows\Fonts\georgiab.ttf', 70)
draw.text((105, 355), 'steppingstonesdev.contact@gmail.com', fill=text_color, font=font_email)

# Website: www.steppingstones.cloud
draw.rectangle([515, 615, 1250, 735], fill=bg_color)
font_web = ImageFont.truetype(r'C:\Windows\Fonts\georgiab.ttf', 44)
draw.text((540, 638), 'www.steppingstones.cloud', fill=text_color, font=font_web)

print('Page 5 text updated.')

# Save to both folders
for base in [workspace, flyer_dir]:
    pages_dir = os.path.join(base, 'public', 'pages')
    os.makedirs(pages_dir, exist_ok=True)
    
    # Save Page 2
    im_p2.save(os.path.join(pages_dir, 'page-2.png'), format='PNG')
    im_p2.save(os.path.join(base, 'Stepping_Stones_Travel_Agency_Flyer-2.png'), format='PNG')
    p2_web = im_p2.resize((int(im_p2.width * 0.5), int(im_p2.height * 0.5)), Image.Resampling.LANCZOS)
    p2_web.save(os.path.join(pages_dir, 'page-2-web.jpg'), 'JPEG', quality=85)
    
    # Save Page 5
    im_p5.save(os.path.join(pages_dir, 'page-5.png'), format='PNG')
    im_p5.save(os.path.join(base, 'Stepping_Stones_Travel_Agency_Flyer-5.png'), format='PNG')
    p5_web = im_p5.resize((int(im_p5.width * 0.5), int(im_p5.height * 0.5)), Image.Resampling.LANCZOS)
    p5_web.save(os.path.join(pages_dir, 'page-5-web.jpg'), 'JPEG', quality=85)

print('--- 3. Processing QR Code ---')
im_qr = Image.open(qr_src).convert('RGBA')

# Trim excessive white margin if needed
qr_gray = im_qr.convert('L')
bbox = qr_gray.point(lambda x: 0 if x > 240 else 255).getbbox()
margin = 40
padded_bbox = (max(0, bbox[0] - margin), max(0, bbox[1] - margin), min(im_qr.width, bbox[2] + margin), min(im_qr.height, bbox[3] + margin))
im_qr_cropped = im_qr.crop(padded_bbox)

# Gold transparent version for dark luxury accent
qw, qh = im_qr_cropped.size
qr_gold = Image.new('RGBA', (qw, qh), (0, 0, 0, 0))
for y in range(qh):
    for x in range(qw):
        r, g, b, a = im_qr_cropped.getpixel((x, y))
        if r > 230 and g > 230 and b > 230:
            continue
        else:
            intensity = 1.0 - (r + g + b) / (3.0 * 255.0)
            alpha = int(min(255, max(0, intensity * 255 * 1.5)))
            qr_gold.putpixel((x, y), (197, 160, 89, alpha))

for base in [workspace, flyer_dir]:
    os.makedirs(os.path.join(base, 'public'), exist_ok=True)
    os.makedirs(os.path.join(base, 'public', 'images'), exist_ok=True)
    
    im_qr.save(os.path.join(base, 'qr-code.png'), format='PNG')
    im_qr.save(os.path.join(base, 'public', 'qr-code.png'), format='PNG')
    im_qr.save(os.path.join(base, 'public', 'images', 'qr-code.png'), format='PNG')
    
    im_qr_cropped.save(os.path.join(base, 'public', 'portfolio_qr.png'), format='PNG')
    im_qr_cropped.save(os.path.join(base, 'portfolio_qr.png'), format='PNG')
    
    qr_gold.save(os.path.join(base, 'public', 'portfolio_qr_gold.png'), format='PNG')

print('QR codes saved successfully.')

print('--- 4. Compiling PDF ---')
doc = fitz.open()
a4 = fitz.paper_rect('a4')

page_files = [
    os.path.join(flyer_dir, 'public', 'pages', 'page-1.png'),
    os.path.join(workspace, 'public', 'pages', 'page-2.png'),
    os.path.join(flyer_dir, 'public', 'pages', 'page-3.png'),
    os.path.join(flyer_dir, 'public', 'pages', 'page-4.png'),
    os.path.join(workspace, 'public', 'pages', 'page-5.png'),
]

for p in page_files:
    img = fitz.open(p)
    pdfbytes = img.convert_to_pdf()
    img_pdf = fitz.open('pdf', pdfbytes)
    page = doc.new_page(width=a4.width, height=a4.height)
    page.show_pdf_page(a4, img_pdf, 0)
    img.close()
    img_pdf.close()

tmp_pdf = os.path.join(workspace, 'scratch_compiled.pdf')
doc.save(tmp_pdf, deflate=True)
doc.close()

pdf_targets = [
    'output.pdf',
    'Stepping_Stones_Travel_Agency_Flyer.pdf',
    'Mohamed Slimani — Offre Agence de Voyage MERN.pdf',
    os.path.join('public', 'flyer.pdf'),
    os.path.join('public', 'organized.pdf'),
]

for base in [workspace, flyer_dir]:
    for target in pdf_targets:
        dest = os.path.join(base, target)
        shutil.copyfile(tmp_pdf, dest)

print('All 5-page PDFs compiled and updated.')
print('Asset processing complete!')
