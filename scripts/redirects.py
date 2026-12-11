#!/usr/bin/env python3
"""Builds docs/redirect-map.csv from the old Popmenu sitemap URL list.

Usage: python3 scripts/redirects.py docs/popmenu-sitemap-urls.txt docs/redirect-map.csv

Every old URL gets a row. Pages that keep their address are "keep (same URL)"; everything
else is a 301 to its new home. Dish pages (/items/...) go to the menu page they belong on:
drinks to /menu/bar, brunch-only dishes to /menu/brunch, everything else to /menu.
"""
import csv
import re
import sys

ORIGIN = "https://www.streetsfinechicken.com"

PAGES = {
    "/": ("/", "keep (same URL)", "Home"),
    "/catering": ("/catering", "keep (same URL)", "Catering menu and request form"),
    "/contact": ("/contact", "keep (same URL)", ""),
    "/gift-cards": ("/gift-cards", "keep (same URL)", ""),
    "/hiring": ("/hiring", "keep (same URL)", "Careers page keeps its address"),
    "/accessibility": ("/accessibility", "keep (same URL)", "Not in the sitemap but linked from every page"),
    "/menu-cedar-springs": ("/menu", "301", "Main menu page"),
    "/menus/main-menu": ("/menu", "301", "Older copy of the food menu"),
    "/menus/cedar-springs-food-toast": ("/menu", "301", "Food menu"),
    "/menus/forest-lane-food-toast": ("/menu", "301", "Closed Forest Lane store's food menu"),
    "/menus/brunch-menu": ("/menu/brunch", "301", "Brunch menu"),
    "/menus/cedar-springs-brunch-toast": ("/menu/brunch", "301", "Brunch menu"),
    "/menus/bar-menu": ("/menu/bar", "301", "Bar menu"),
    "/menus/the-bar-toast": ("/menu/bar", "301", "Bar menu"),
    "/menus/streets-fine-chicken-catering": ("/catering", "301", "Catering menu"),
    "/streets-fine-chicken-catering": ("/catering", "301", "Blank Popmenu page"),
    "/online-ordering-catering": ("/catering", "301", "Popmenu catering ordering"),
    "/popmenu-catering": ("/catering", "301", "Popmenu catering ordering"),
    "/popmenu-catering/cedar-springs": ("/catering", "301", "Popmenu catering ordering"),
    "/popmenu-catering/cedar-springs/menus/streets-fine-chicken-catering": ("/catering", "301", "Popmenu catering menu"),
    "/order-online": ("/order", "301", "Broken Popmenu ordering page; /order sends guests to Toast"),
    "/popmenu-order": ("/order", "301", "Where /order-online used to forward"),
    "/photo-gallery": ("/", "301", "Blank gallery page; the dish photos are on the home page"),
    "/reviews": ("/", "301", "Popmenu review giveaway page, not carried over"),
}

# Pages the sitemap doesn't list but the old site links to or forwards to.
EXTRA = ["/accessibility", "/popmenu-order", "/popmenu-catering"]

BAR_WORDS = re.compile(
    r"amaretto|aperol|appletini|aviation|bacardi|barrel|bella|black-russian|blue-curacao|bombay|brandy|btl-|buffalo-trace|bulleit|calypso|campari|candy-crush|carajillo|carousel|chalk-hill|chandon|clos-du-bois|coors|corralejo|cosmopolitan|crown-royal|dallas-martini|deep-eddy|dewers|dft-|dock-of-the-bay|dolly|don-julio|dublin|e-and-j|ecco|el-jimador|espresso-martini|evan-williams|fireball|franciscan|frangelico|french-75|frose|frozen|gimlet|gl-|gran-marnier|green-tea-shot|grey-goose|half-life|hendricks|hess|hop-and|hopt-and|hot-toddy|house-cabernet|house-chardonnay|house-sauvignon|irish-coffee|iron-wolf|jack-daniels|jameson|johnnie|kahlua|kettle-one|lemon-drop|lonestar|long-island|macallan|makers|malibu|manhattan|margarita|martini|mexican-candy|mexpresso|michelada|michelob|mojito|moscow|negroni|old-fashion|old-vine|ole-smoky|painted-donkey|paloma|palomino|pearl|persephone|pinot|ranch-water|rayu|remy|revolver|rittenhouse|riverboat|rosato|rotater|rumchata|sangria|sauvignon|shiner|smash-the-like|st-elder|staycation|studio-miraval|super-texan|tanqueray|temptress|templeton|tequila|that-tea|the-barrel|hotscotch|sanchita|titos|top-shelf|watermelon-liquor|weller|well-|whiskey|white-choc|white-haven|white-russian|white-tea-shot|adios|american-sparkling|angel-envy|austin-east|modelo|mimosas|whiskey-sour|bloody-mary|blood"
)
BRUNCH_WORDS = re.compile(
    r"brunch|breakfast|french-toast|steak-and-eggs|ribeye-and-eggs|show-bird|bacon-deviled|^egg$|slice-ham|slice-of-bacon|single-waffle|fresh-fruit|biscuits-and-gravy|side-peanut-butter"
)


def classify(slug: str) -> tuple[str, str]:
    if slug.startswith("brunch-bloody") or slug.startswith("brunch-mimosa") or slug == "brunch-carafe":
        return "/menu/brunch", "Brunch drink"
    if BAR_WORDS.search(slug):
        return "/menu/bar", "Drink"
    if BRUNCH_WORDS.search(slug):
        return "/menu/brunch", "Brunch dish"
    return "/menu", "Dish"


def main(src: str, dest: str) -> None:
    urls = [u.strip() for u in open(src, encoding="utf8") if u.strip()]
    paths = []
    for u in urls:
        p = u.replace(ORIGIN, "").rstrip("/") or "/"
        paths.append(p)
    for p in EXTRA:
        if p not in paths:
            paths.append(p)
    rows = []
    for p in paths:
        if p in PAGES:
            new, action, note = PAGES[p]
            kind = "popmenu menu" if p.startswith("/menus/") else "page"
        elif p.startswith("/items/"):
            new, note = classify(p[len("/items/"):])
            action, kind = "301", "dish page"
        else:
            raise SystemExit(f"No rule for {p}: add it to PAGES")
        rows.append([ORIGIN + ("" if p == "/" else p), kind, new, action, note])
    with open(dest, "w", newline="", encoding="utf8") as f:
        w = csv.writer(f, lineterminator="\n")
        w.writerow(["old_url", "old_page_type", "new_path", "action", "notes"])
        w.writerows(rows)
    moved = sum(1 for r in rows if r[3] == "301")
    print(f"{len(rows)} old URLs: {moved} redirected, {len(rows) - moved} keep their address")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
