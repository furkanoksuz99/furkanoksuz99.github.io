const target = new URL('../fukilingo/', location.href);
target.hash = location.hash;
location.replace(target.href);
