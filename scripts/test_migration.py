from migrate_wordpress import clean_content, rows
assert list(rows("INSERT INTO `wp_posts` VALUES (1,'a;b');\nINSERT INTO `wp_posts` VALUES (2,'c');", "wp_posts")) == [['1','a;b'],['2','c']]
result=clean_content('<p onclick="evil()">ಕನ್ನಡ <a href="javascript:alert(1)">link</a><img src="https://example.org/image.png" onerror="evil()"><script>alert(1)</script></p>')
assert 'onclick' not in result and 'javascript:' not in result and 'script' not in result and 'onerror' not in result
assert 'ಕನ್ನಡ' in result and 'https://example.org/image.png' in result
print('Migration parser and HTML sanitisation checks passed')
