import os, re

pages_dir = r'C:\Users\Hello\Desktop\AGRILINK\public\pages'
pages = ['dashboard','products','orders','tracking','admin','login','register','index']

for fname in os.listdir(pages_dir):
    if not fname.endswith('.html'):
        continue
    fpath = os.path.join(pages_dir, fname)
    with open(fpath, 'r', encoding='utf-8') as f:
        c = f.read()

    original = c

    # Fix relative href links -> absolute
    for p in pages:
        c = c.replace(f'href="{p}.html"', f'href="/{p}.html"')

    # Fix window.location.href relative paths in JS
    for p in pages:
        c = c.replace(f"window.location.href = '{p}.html'", f"window.location.href = '/{p}.html'")
        c = c.replace(f"window.location.href='{p}.html'", f"window.location.href='/{p}.html'")
        c = c.replace(f'window.location.href = "{p}.html"', f'window.location.href = "/{p}.html"')

    # Fix static <a href="orders.html"> inside JS template literals
    for p in pages:
        c = c.replace(f'href=\\"{p}.html\\"', f'href=\\"/{p}.html\\"')

    # Fix products modal - remove static <a href> wrapper on Place Order button
    c = c.replace('<a href="/orders.html" class="btn btn-primary btn-pulse">Place Order \u2192</a>',
                  '<button class="btn btn-primary btn-pulse" id="placeOrderBtn">Place Order \u2192</button>')

    # Fix login page redirect after already logged in
    c = c.replace("window.location.href = 'dashboard.html'", "window.location.href = '/dashboard.html'")
    c = c.replace("window.location.href = 'admin.html'", "window.location.href = '/admin.html'")
    c = c.replace("window.location.href = 'login.html'", "window.location.href = '/login.html'")

    if c != original:
        with open(fpath, 'w', encoding='utf-8') as f:
            f.write(c)
        print(f'Fixed: {fname}')
    else:
        print(f'No changes: {fname}')

print('\nDone!')
