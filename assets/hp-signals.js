(()=>{
const IC=/*ICONS*/{"tb0": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\"><path d=\"M5.00977 3.16927C4.91772 3.16927 4.8431 3.24389 4.8431 3.33594V16.6616C4.8431 16.7536 4.91772 16.8282 5.00977 16.8282H8.34788V18.1616H5.00977C4.18134 18.1616 3.50977 17.49 3.50977 16.6616V3.33594C3.50977 2.50751 4.18134 1.83594 5.00976 1.83594L14.9987 1.83594C15.8271 1.83594 16.4987 2.50751 16.4987 3.33594V9.99934H15.1654V3.33594C15.1654 3.24389 15.0908 3.16927 14.9987 3.16927L5.00977 3.16927Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"currentColor\"/><path d=\"M10.3421 11.804C10.525 11.62 10.798 11.5589 11.0419 11.6473L17.7472 14.0767C18.0019 14.169 18.1755 14.4064 18.1862 14.6771C18.1969 14.9479 18.0427 15.1982 17.7961 15.3104L15.0865 16.5427L13.8856 19.2263C13.7749 19.4737 13.5255 19.6294 13.2546 19.6202C12.9837 19.6111 12.7453 19.4388 12.6516 19.1845L10.1893 12.5046C10.0996 12.2612 10.1592 11.9879 10.3421 11.804ZM11.9365 13.3896L13.3368 17.1884L13.9724 15.7679C14.0388 15.6196 14.1571 15.5006 14.305 15.4333L15.756 14.7734L11.9365 13.3896Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"currentColor\"/><path d=\"M6.85409 6.68737C6.85409 6.31918 7.15256 6.0207 7.52075 6.0207H12.5594C12.9276 6.0207 13.2261 6.31918 13.2261 6.68737C13.2261 7.05556 12.9276 7.35403 12.5594 7.35403H7.52075C7.15256 7.35403 6.85409 7.05556 6.85409 6.68737Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"currentColor\"/><path d=\"M6.85409 9.1715C6.85409 8.80331 7.15256 8.50483 7.52075 8.50483H12.5594C12.9276 8.50483 13.2261 8.80331 13.2261 9.1715C13.2261 9.53969 12.9276 9.83816 12.5594 9.83816H7.52075C7.15256 9.83816 6.85409 9.53969 6.85409 9.1715Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"currentColor\"/></svg>", "tb1": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\"><path d=\"M13.5001 2.33268C13.5001 1.96449 13.7986 1.66602 14.1668 1.66602C14.535 1.66602 14.8335 1.96449 14.8335 2.33268V4.16602H15.8335C16.5699 4.16602 17.1668 4.76297 17.1668 5.49935V12.166C17.1668 12.5212 17.0251 12.8616 16.7732 13.1119C16.5212 13.3622 16.1798 13.5017 15.8247 13.4993L14.8335 13.4928V15.416C14.8335 15.7842 14.535 16.0827 14.1668 16.0827C13.7986 16.0827 13.5001 15.7842 13.5001 15.416V13.484L12.4914 13.4773C11.7584 13.4725 11.1668 12.877 11.1668 12.144V5.49935C11.1668 4.76297 11.7638 4.16602 12.5002 4.16602H13.5001V2.33268ZM12.5002 5.49935H15.8335V12.166L12.5002 12.144V5.49935Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"currentColor\"/><path d=\"M7.50016 6.66602C8.23654 6.66602 8.8335 7.26297 8.8335 7.99935V14.666C8.8335 15.0212 8.69181 15.3616 8.43985 15.6119C8.1879 15.8622 7.8465 16.0017 7.49136 15.9993L6.50012 15.9928V17.666C6.50012 18.0342 6.20164 18.3327 5.83345 18.3327C5.46527 18.3327 5.16679 18.0342 5.16679 17.666V15.984L4.15803 15.9773C3.4251 15.9725 2.8335 15.377 2.8335 14.644V7.99935C2.8335 7.26297 3.43045 6.66602 4.16683 6.66602H5.16679V4.83268C5.16679 4.46449 5.46527 4.16602 5.83346 4.16602C6.20164 4.16602 6.50012 4.46449 6.50012 4.83268V6.66602H7.50016ZM4.16683 7.99935H7.50016V14.666L4.16683 14.644V7.99935Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"currentColor\"/></svg>", "tb2": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\"><path d=\"M15.0007 7.08268C16.1512 7.08268 17.084 6.14994 17.084 4.99935C17.084 3.84876 16.1512 2.91602 15.0007 2.91602C13.8501 2.91602 12.9173 3.84876 12.9173 4.99935C12.9173 5.3315 12.995 5.6455 13.1333 5.92415L5.92443 13.1322C5.64596 12.9941 5.3322 12.9165 5.00033 12.9165C3.84973 12.9165 2.91699 13.8492 2.91699 14.9998C2.91699 16.1504 3.84973 17.0832 5.00033 17.0832C6.15092 17.0832 7.08366 16.1504 7.08366 14.9998C7.08366 14.6675 7.00587 14.3534 6.8675 14.0747L14.0762 6.86687C14.3548 7.00502 14.6686 7.08268 15.0007 7.08268ZM16.2507 4.99935C16.2507 5.6897 15.691 6.24935 15.0007 6.24935C14.3103 6.24935 13.7507 5.6897 13.7507 4.99935C13.7507 4.30899 14.3103 3.74935 15.0007 3.74935C15.691 3.74935 16.2507 4.30899 16.2507 4.99935ZM6.25033 14.9998C6.25033 15.6902 5.69068 16.2498 5.00033 16.2498C4.30997 16.2498 3.75033 15.6902 3.75033 14.9998C3.75033 14.3095 4.30997 13.7498 5.00033 13.7498C5.69068 13.7498 6.25033 14.3095 6.25033 14.9998Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"currentColor\"/><path d=\"M14.4172 11.6665C14.4172 11.2983 14.1187 10.9998 13.7505 10.9998C13.3823 10.9998 13.0838 11.2983 13.0838 11.6665V13.0831H11.6672C11.299 13.0831 11.0005 13.3816 11.0005 13.7498C11.0005 14.118 11.299 14.4165 11.6672 14.4165H13.0838V15.8331C13.0838 16.2013 13.3823 16.4998 13.7505 16.4998C14.1187 16.4998 14.4172 16.2013 14.4172 15.8331V14.4165H15.8338C16.202 14.4165 16.5005 14.118 16.5005 13.7498C16.5005 13.3816 16.202 13.0831 15.8338 13.0831H14.4172V11.6665Z\" fill=\"currentColor\"/></svg>", "tb3": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\"><path d=\"M15.0058 4.57943C15.374 4.57943 15.6725 4.28095 15.6725 3.91276C15.6725 3.54457 15.374 3.24609 15.0058 3.24609C14.6376 3.24609 14.3392 3.54457 14.3392 3.91276C14.3392 4.28095 14.6376 4.57943 15.0058 4.57943Z\" fill=\"currentColor\"/><path d=\"M13.8476 4.4337C13.8476 4.80189 13.5492 5.10036 13.181 5.10036C12.8128 5.10036 12.5143 4.80189 12.5143 4.4337C12.5143 4.06551 12.8128 3.76703 13.181 3.76703C13.5492 3.76703 13.8476 4.06551 13.8476 4.4337Z\" fill=\"currentColor\"/><path d=\"M11.3162 5.64378C11.6844 5.64378 11.9829 5.3453 11.9829 4.97711C11.9829 4.60892 11.6844 4.31045 11.3162 4.31045C10.9481 4.31045 10.6496 4.60892 10.6496 4.97711C10.6496 5.3453 10.9481 5.64378 11.3162 5.64378Z\" fill=\"currentColor\"/><path d=\"M9.75596 6.14369C10.1083 6.03697 10.3075 5.66478 10.2008 5.3124C10.094 4.96002 9.72185 4.76088 9.36947 4.86761L3.2826 6.71116C2.96631 6.80696 2.75 7.09849 2.75 7.42896V16.5828C2.75 17.2108 3.47569 17.5607 3.96706 17.1696L10.63 11.8664C10.9181 11.6371 10.9658 11.2177 10.7365 10.9297C10.5072 10.6416 10.0878 10.5939 9.79972 10.8232L4.08333 15.373V7.86179L9.75596 6.14369Z\" fill=\"currentColor\"/><path d=\"M15.1204 7.96397C15.1204 8.33216 14.8219 8.63064 14.4538 8.63064C14.0856 8.63064 13.7871 8.33216 13.7871 7.96397C13.7871 7.59578 14.0856 7.2973 14.4538 7.2973C14.8219 7.2973 15.1204 7.59578 15.1204 7.96397Z\" fill=\"currentColor\"/><path d=\"M15.9169 7.46456C16.2851 7.46456 16.5835 7.16608 16.5835 6.79789C16.5835 6.4297 16.2851 6.13123 15.9169 6.13123C15.5487 6.13123 15.2502 6.4297 15.2502 6.79789C15.2502 7.16608 15.5487 7.46456 15.9169 7.46456Z\" fill=\"currentColor\"/><path d=\"M13.6918 9.09251C13.6918 9.4607 13.3933 9.75918 13.0251 9.75918C12.6569 9.75918 12.3585 9.4607 12.3585 9.09251C12.3585 8.72432 12.6569 8.42584 13.0251 8.42584C13.3933 8.42584 13.6918 8.72432 13.6918 9.09251Z\" fill=\"currentColor\"/><path d=\"M11.6142 10.9012C11.9824 10.9012 12.2809 10.6028 12.2809 10.2346C12.2809 9.86639 11.9824 9.56791 11.6142 9.56791C11.246 9.56791 10.9475 9.86639 10.9475 10.2346C10.9475 10.6028 11.246 10.9012 11.6142 10.9012Z\" fill=\"currentColor\"/></svg>", "tb4": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\"><path d=\"M3.76168 16.7425H3.57327L3.3335 17.5H3.99694C4.69094 17.4757 4.98692 17.3713 5.46836 17.1046C6.20774 16.695 6.75407 16.0018 7.14807 14.9734C7.36219 14.4144 7.45705 14.0165 8.11764 10.9056C8.50928 9.06126 8.59963 8.72344 8.66121 8.49511H10.3089L10.5069 7.66416H9.10396C8.80156 7.66416 8.84375 7.47288 8.87286 7.34091C8.87367 7.33724 8.87447 7.33362 8.87525 7.33004C8.89832 7.22457 8.93261 7.07834 8.97119 6.91379C9.02576 6.68103 9.08893 6.41161 9.14111 6.16908C9.33889 5.24968 9.58479 4.26881 9.68688 3.99208C9.84843 3.5542 10.1202 3.31463 10.4153 3.26965C10.7906 3.21247 11.0812 3.38539 11.1518 3.86619L11.1768 4.03644H12.109L12.4245 2.62065L12.3462 2.59767C11.9052 2.46798 10.4179 2.46732 9.82855 2.59642C9.3941 2.6916 9.06337 2.82027 8.7352 3.02178C7.83327 3.57562 7.39977 4.35502 7.02461 6.09726C6.8689 6.82035 6.78492 7.20974 6.58346 7.43695C6.382 7.66416 6.07798 7.87279 5.66162 7.87279H5.41L5.27751 8.49511H6.28371C6.43243 8.49511 6.46171 8.5646 6.46171 8.60454C6.46171 8.75835 5.09004 14.9354 4.97225 15.3088C4.79495 15.8709 4.67725 16.1357 4.48172 16.3481C4.26271 16.586 4.05996 16.7177 3.76168 16.7425Z\" fill=\"currentColor\"/><path d=\"M11.5779 12.5968C11.4593 12.5968 11.2296 12.7728 10.8462 13.302L10.5511 12.9695C11.1509 12.0686 11.7639 11.5 12.2099 11.5C12.5933 11.5 12.7755 11.9555 13.0507 12.8407L13.2472 13.4712C14.2009 12.0017 14.6962 11.5 15.258 11.5C15.63 11.5 15.8445 11.805 15.8331 12.163C15.8208 12.5486 15.4791 12.8397 15.258 12.8397C15.1603 12.8397 15.1109 12.7955 15.0284 12.701C14.9657 12.6292 14.8652 12.5781 14.7494 12.5781C14.6118 12.5781 14.4096 12.7099 14.1477 13.0197C13.9276 13.2804 13.677 13.6069 13.4227 13.9955L13.8526 15.4443C14.0566 16.1309 14.2113 16.4102 14.3878 16.4102C14.5463 16.4102 14.8139 16.1741 15.2172 15.6705L15.4981 16.003C14.8272 17.0958 14.2123 17.5 13.7549 17.5C13.3848 17.5 13.0887 17.1233 12.8362 16.24L12.5421 15.2122C11.5362 16.8735 11.0152 17.5 10.3993 17.5C10.0406 17.5 9.76726 17.2109 9.77296 16.8066C9.77865 16.4102 10.0937 16.0905 10.348 16.0905C10.4259 16.0905 10.5056 16.1525 10.5777 16.2273C10.6508 16.302 10.7542 16.3355 10.8567 16.3355C11.1651 16.3355 11.6728 15.7227 12.3665 14.623L12.0078 13.424C11.7981 12.7217 11.7003 12.5968 11.5779 12.5968Z\" fill=\"currentColor\"/></svg>", "star": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\"><path transform=\"translate(10.884 1.48)\" d=\"M4.0395 0L4.9483 3.0398L8.0791 4.0395L4.9481 4.9481L4.0395 8.0791L3.1107 4.9481L0 4.0395L3.1107 3.0398L4.0395 0Z\" fill=\"currentColor\"/><path transform=\"translate(0.273 3.671)\" d=\"M6.8012 0L8.3311 5.118L13.6023 6.8012L8.3309 8.3309L6.8012 13.6023L5.2373 8.3309L0 6.8012L5.2373 5.118L6.8012 0Z\" fill=\"currentColor\"/><path transform=\"translate(10.884 12.711)\" d=\"M2.7941 0L3.4461 2.1421L5.5883 2.7941L3.4461 3.4461L2.7941 5.5883L2.1421 3.4461L0 2.7941L2.1421 2.1421L2.7941 0Z\" fill=\"currentColor\"/></svg>", "close": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\"><path d=\"M7.62301 7.62301C7.83129 7.41473 8.16897 7.41473 8.37725 7.62301L12.0001 11.2459L15.623 7.62301C15.8313 7.41473 16.169 7.41473 16.3773 7.62301C16.5855 7.83129 16.5855 8.16897 16.3773 8.37725L12.7544 12.0001L16.3773 15.623C16.5855 15.8313 16.5855 16.169 16.3773 16.3773C16.169 16.5855 15.8313 16.5855 15.623 16.3773L12.0001 12.7544L8.37725 16.3773C8.16897 16.5855 7.83129 16.5855 7.62301 16.3773C7.41473 16.169 7.41473 15.8313 7.62301 15.623L11.2459 12.0001L7.62301 8.37725C7.41473 8.16897 7.41473 7.83129 7.62301 7.62301Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"currentColor\"/></svg>", "hx": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\"><path d=\"M3.62301 3.62301C3.83129 3.41473 4.16897 3.41473 4.37725 3.62301L8.00013 7.24588L11.623 3.62301C11.8313 3.41473 12.169 3.41473 12.3773 3.62301C12.5855 3.83129 12.5855 4.16897 12.3773 4.37725L8.75438 8.00013L12.3773 11.623C12.5855 11.8313 12.5855 12.169 12.3773 12.3773C12.169 12.5855 11.8313 12.5855 11.623 12.3773L8.00013 8.75438L4.37725 12.3773C4.16897 12.5855 3.83129 12.5855 3.62301 12.3773C3.41473 12.169 3.41473 11.8313 3.62301 11.623L7.24588 8.00013L3.62301 4.37725C3.41473 4.16897 3.41473 3.83129 3.62301 3.62301Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"currentColor\"/></svg>", "up": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\"><path d=\"M5.99997 5.19948C5.70542 5.19948 5.46663 4.9607 5.46663 4.66615C5.46663 4.37159 5.70542 4.13281 5.99997 4.13281H11.3333C11.6279 4.13281 11.8666 4.37159 11.8666 4.66615V9.99932C11.8666 10.2939 11.6279 10.5326 11.3333 10.5326C11.0387 10.5326 10.8 10.2939 10.8 9.99932V5.95373L5.04376 11.7099C4.83548 11.9182 4.49779 11.9182 4.28951 11.7099C4.08123 11.5017 4.08123 11.164 4.28951 10.9557L10.0457 5.19948H5.99997Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"currentColor\"/></svg>", "down": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\"><path d=\"M4.28951 4.28902C4.49779 4.08074 4.83548 4.08074 5.04376 4.28902L10.8 10.0452V5.99948C10.8 5.70493 11.0387 5.46615 11.3333 5.46615C11.6279 5.46615 11.8666 5.70493 11.8666 5.99948V11.3328C11.8666 11.6274 11.6279 11.8661 11.3333 11.8661H6.00013C5.70558 11.8661 5.4668 11.6274 5.4668 11.3328C5.4668 11.0383 5.70558 10.7995 6.00013 10.7995H10.0457L4.28951 5.04327C4.08123 4.83499 4.08123 4.4973 4.28951 4.28902Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"currentColor\"/></svg>", "eye": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\"><path d=\"M12 10.5334C11.19 10.5334 10.5334 11.19 10.5334 12C10.5334 12.8101 11.19 13.4667 12 13.4667C12.8101 13.4667 13.4667 12.8101 13.4667 12C13.4667 11.19 12.8101 10.5334 12 10.5334ZM9.46671 12C9.46671 10.6009 10.6009 9.4667 12 9.4667C13.3992 9.4667 14.5334 10.6009 14.5334 12C14.5334 13.3992 13.3992 14.5334 12 14.5334C10.6009 14.5334 9.46671 13.3992 9.46671 12Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"currentColor\"/><path d=\"M6.48926 12C6.97136 12.7962 7.59355 13.7675 8.42901 14.5749C9.35399 15.4688 10.5114 16.1334 12 16.1334C13.4887 16.1334 14.6461 15.4688 15.5711 14.5749C16.4066 13.7675 17.0288 12.7962 17.5108 12C17.0288 11.2039 16.4066 10.2326 15.5711 9.42521C14.6461 8.53132 13.4887 7.8667 12 7.8667C10.5114 7.8667 9.35399 8.53132 8.42901 9.42521C7.59355 10.2326 6.97136 11.2039 6.48926 12ZM7.68776 8.65819C8.7461 7.63542 10.1554 6.80003 12 6.80003C13.8447 6.80003 15.254 7.63542 16.3123 8.65819C17.3546 9.66547 18.0844 10.8817 18.581 11.7095L18.5907 11.7256C18.692 11.8945 18.692 12.1055 18.5907 12.2744L18.581 12.2906C18.0844 13.1183 17.3546 14.3346 16.3123 15.3419C15.254 16.3647 13.8447 17.2 12 17.2C10.1554 17.2 8.7461 16.3647 7.68776 15.3419C6.64547 14.3346 5.91575 13.1184 5.41912 12.2906L5.40941 12.2744C5.30807 12.1055 5.30807 11.8945 5.40941 11.7256L5.41912 11.7094C5.91575 10.8817 6.64547 9.66545 7.68776 8.65819Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"currentColor\"/></svg>", "signals": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\"><path d=\"M7.66308 6.90885C7.87136 7.11713 7.87136 7.45482 7.66308 7.6631C5.26787 10.0583 5.26787 13.9417 7.66308 16.3369C7.87136 16.5452 7.87136 16.8829 7.66308 17.0912C7.4548 17.2995 7.11711 17.2995 6.90883 17.0912C4.09706 14.2794 4.09706 9.72062 6.90883 6.90885C7.11711 6.70057 7.4548 6.70057 7.66308 6.90885ZM16.3369 6.90888C16.5452 6.7006 16.8829 6.7006 17.0912 6.90888C19.9029 9.72065 19.9029 14.2794 17.0912 17.0912C16.8829 17.2995 16.5452 17.2995 16.3369 17.0912C16.1286 16.8829 16.1286 16.5452 16.3369 16.337C18.7321 13.9418 18.7321 10.0583 16.3369 7.66313C16.1286 7.45485 16.1286 7.11716 16.3369 6.90888ZM9.5487 8.79444C9.75698 9.00272 9.75698 9.34041 9.5487 9.54869C8.19488 10.9025 8.19488 13.0975 9.5487 14.4513C9.75698 14.6596 9.75698 14.9973 9.5487 15.2055C9.34042 15.4138 9.00273 15.4138 8.79445 15.2055C7.02408 13.4352 7.02408 10.5648 8.79445 8.79444C9.00273 8.58616 9.34042 8.58616 9.5487 8.79444ZM14.4513 8.79447C14.6596 8.58619 14.9973 8.58619 15.2056 8.79447C16.9759 10.5648 16.9759 13.4352 15.2056 15.2056C14.9973 15.4138 14.6596 15.4138 14.4513 15.2056C14.243 14.9973 14.243 14.6596 14.4513 14.4513C15.8051 13.0975 15.8051 10.9025 14.4513 9.54871C14.243 9.34044 14.243 9.00275 14.4513 8.79447ZM12 11.2C11.5582 11.2 11.2 11.5582 11.2 12C11.2 12.4418 11.5582 12.8 12 12.8C12.4418 12.8 12.8 12.4418 12.8 12C12.8 11.5582 12.4418 11.2 12 11.2ZM10.1333 12C10.1333 10.9691 10.9691 10.1334 12 10.1334C13.0309 10.1334 13.8667 10.9691 13.8667 12C13.8667 13.031 13.0309 13.8667 12 13.8667C10.9691 13.8667 10.1333 13.031 10.1333 12Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"currentColor\"/></svg>", "gear": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\"><path d=\"M14.6666 12C14.6666 13.4728 13.4727 14.6667 12 14.6667C10.5272 14.6667 9.33329 13.4728 9.33329 12C9.33329 10.5272 10.5272 9.33333 12 9.33333C13.4727 9.33333 14.6666 10.5272 14.6666 12ZM13.6666 12C13.6666 12.9205 12.9204 13.6667 12 13.6667C11.0795 13.6667 10.3333 12.9205 10.3333 12C10.3333 11.0795 11.0795 10.3333 12 10.3333C12.9204 10.3333 13.6666 11.0795 13.6666 12Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"currentColor\"/><path d=\"M10.5594 5.86925C10.6217 5.55764 10.8953 5.33333 11.2131 5.33333H12.7867C13.1045 5.33333 13.3781 5.55763 13.4404 5.86925L13.7279 7.30661C13.8532 7.35278 13.9762 7.40383 14.0967 7.45952L15.3165 6.6463C15.5809 6.47003 15.933 6.50489 16.1577 6.7296L17.2704 7.8423C17.4951 8.06701 17.53 8.41909 17.3537 8.6835L16.5405 9.90335C16.5961 10.0237 16.6472 10.1467 16.6933 10.272L18.1307 10.5595C18.4424 10.6218 18.6667 10.8954 18.6667 11.2132V12.7868C18.6667 13.1046 18.4424 13.3782 18.1307 13.4405L16.6933 13.728C16.6472 13.8533 16.5961 13.9763 16.5404 14.0967L17.3536 15.3165C17.5299 15.5809 17.495 15.933 17.2703 16.1577L16.1576 17.2704C15.9329 17.4951 15.5808 17.53 15.3164 17.3537L14.0966 16.5405C13.9762 16.5962 13.8532 16.6472 13.7279 16.6934L13.4404 18.1307C13.3781 18.4424 13.1045 18.6667 12.7867 18.6667H11.2131C10.8953 18.6667 10.6217 18.4424 10.5594 18.1307L10.2719 16.6933C10.1466 16.6472 10.0237 16.5962 9.9033 16.5405L8.6835 17.3537C8.41909 17.53 8.06701 17.4951 7.8423 17.2704L6.7296 16.1577C6.50489 15.933 6.47003 15.5809 6.6463 15.3165L7.45949 14.0967C7.4038 13.9763 7.35275 13.8533 7.30659 13.728L5.86925 13.4405C5.55764 13.3782 5.33333 13.1046 5.33333 12.7868V11.2132C5.33333 10.8954 5.55763 10.6218 5.86925 10.5595L7.30661 10.272C7.35276 10.1467 7.40379 10.0237 7.45947 9.90333L6.64625 8.6835C6.46997 8.41909 6.50484 8.06701 6.72955 7.8423L7.84225 6.7296C8.06696 6.50489 8.41904 6.47003 8.68345 6.6463L9.90327 7.45952C10.0236 7.40384 10.1466 7.35281 10.2719 7.30666L10.5594 5.86925ZM12.6665 6.33333L12.9821 8.12146C13.3618 8.21731 13.7199 8.36745 14.0476 8.56315L15.5355 7.52165L16.4783 8.46446L15.4368 9.95231C15.6325 10.28 15.7826 10.6381 15.8785 11.0177L17.6666 11.3333V12.6666L15.8785 12.9822C15.7826 13.3619 15.6325 13.72 15.4368 14.0477L16.4782 15.5355L15.5354 16.4783L14.0476 15.4369C13.7199 15.6325 13.3618 15.7827 12.9821 15.8785L12.6665 17.6667H11.3332L11.0177 15.8785C10.638 15.7826 10.28 15.6325 9.95228 15.4368L8.46442 16.4783L7.52162 15.5355L8.56311 14.0477C8.36743 13.7199 8.21729 13.3619 8.12144 12.9822L6.33329 12.6666V11.3333L8.12145 11.0177C8.2173 10.6381 8.36742 10.2801 8.56308 9.95237L7.52154 8.46446L8.46435 7.52165L9.95224 8.56317C10.2799 8.36749 10.638 8.21736 11.0177 8.1215L11.3332 6.33333H12.6665Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"currentColor\"/></svg>", "trash": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\"><path d=\"M12.3477 10.2966C12.3477 10.002 12.1089 9.76327 11.8143 9.76327C11.5198 9.76327 11.281 10.002 11.281 10.2966V15.843C11.281 16.1376 11.5198 16.3764 11.8143 16.3764C12.1089 16.3764 12.3477 16.1376 12.3477 15.843V10.2966Z\" fill=\"currentColor\"/><path d=\"M9.49733 9.7641C9.79143 9.74776 10.0431 9.97293 10.0594 10.267L10.3676 15.8135C10.3839 16.1076 10.1587 16.3592 9.86463 16.3756C9.57054 16.3919 9.31888 16.1667 9.30254 15.8726L8.9944 10.3262C8.97806 10.0321 9.20323 9.78044 9.49733 9.7641Z\" fill=\"currentColor\"/><path d=\"M14.6344 10.3262C14.6507 10.0321 14.4256 9.78044 14.1315 9.7641C13.8374 9.74776 13.5857 9.97293 13.5694 10.267L13.2612 15.8135C13.2449 16.1076 13.4701 16.3592 13.7642 16.3756C14.0583 16.3919 14.3099 16.1667 14.3263 15.8726L14.6344 10.3262Z\" fill=\"currentColor\"/><path d=\"M14.5333 6.92596V7.44997H18C18.2945 7.44997 18.5333 7.68875 18.5333 7.9833C18.5333 8.27785 18.2945 8.51663 18 8.51663H17.2031L16.683 17.039C16.6271 17.9535 15.8691 18.6667 14.9528 18.6667H9.047C8.1305 18.6667 7.3724 17.9532 7.31685 17.0384L6.79947 8.51663H5.99996C5.70541 8.51663 5.46663 8.27785 5.46663 7.9833C5.46663 7.68875 5.70541 7.44997 5.99996 7.44997H9.46663V6.92596C9.46663 5.96867 10.2427 5.19263 11.2 5.19263H12.8C13.7573 5.19263 14.5333 5.96867 14.5333 6.92596ZM10.5333 6.92596C10.5333 6.55777 10.8318 6.25929 11.2 6.25929H12.8C13.1682 6.25929 13.4666 6.55777 13.4666 6.92596V7.44997H10.5333V6.92596ZM7.8681 8.51663H16.1344L15.6183 16.974C15.5968 17.3257 15.3053 17.6 14.9528 17.6H9.047C8.6945 17.6 8.40292 17.3256 8.38156 16.9738L7.8681 8.51663Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"currentColor\"/></svg>", "chevup": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\"><path d=\"M11.6383 9.2748C11.8426 9.08622 12.1575 9.08622 12.3617 9.2748L16.6951 13.2748C16.9115 13.4746 16.925 13.812 16.7252 14.0284C16.5254 14.2449 16.188 14.2584 15.9716 14.0586L12 10.3925L8.02842 14.0586C7.81198 14.2584 7.47456 14.2449 7.27477 14.0284C7.07498 13.812 7.08848 13.4746 7.30492 13.2748L11.6383 9.2748Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"currentColor\"/></svg>", "search": "<svg width=\"15\" height=\"15\" viewBox=\"0 0 15 15\" fill=\"none\"><path d=\"M4.00842 4.07263C3.81601 4.27071 3.87352 4.58597 4.09973 4.74436C4.32593 4.90275 4.63466 4.84197 4.84142 4.65892C4.96627 4.5484 5.10412 4.45256 5.25237 4.37374C5.54847 4.2163 5.87762 4.13118 6.21291 4.12532C6.54821 4.11947 6.88013 4.19306 7.18154 4.34006C7.33245 4.41367 7.47357 4.50463 7.6022 4.61074C7.81522 4.78645 8.12588 4.83642 8.34642 4.67024C8.56696 4.50405 8.61343 4.18697 8.41423 3.99573C8.18061 3.77145 7.91281 3.58412 7.61991 3.44127C7.17666 3.22508 6.68854 3.11687 6.19546 3.12548C5.70238 3.13408 5.21833 3.25927 4.7829 3.49079C4.49517 3.64378 4.23406 3.84033 4.00842 4.07263Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"currentColor\"/><path d=\"M10.2001 9.31623C11.7267 7.35472 11.5885 4.51742 9.78553 2.71447C7.83291 0.761845 4.66709 0.761845 2.71447 2.71447C0.761845 4.66709 0.761845 7.83291 2.71447 9.78553C4.51742 11.5885 7.35472 11.7267 9.31624 10.2001L12.0581 12.9419C12.3021 13.186 12.6979 13.186 12.9419 12.9419C13.186 12.6979 13.186 12.3021 12.9419 12.0581L10.2001 9.31623ZM9.07843 3.42157C10.6405 4.98367 10.6405 7.51633 9.07843 9.07843C7.51633 10.6405 4.98367 10.6405 3.42157 9.07843C1.85948 7.51633 1.85948 4.98367 3.42157 3.42157C4.98367 1.85948 7.51633 1.85948 9.07843 3.42157Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"currentColor\"/></svg>"}/*END*/;
const D=window.HSDATA,T=D.times,Q=new URLSearchParams(location.search),IMG='img/hp/signals/';
const ic=(n,c)=>IC[n].replace('<svg',`<svg${c?` class="${c}"`:''}`);
// off state = the same icon struck through (no colour change)
const icx=n=>IC[n].replace('</svg>','<path d="M5.5 5.5 18.5 18.5" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/></svg>');
const f2=(v,d=2)=>(v<0?'−':'')+Math.abs(v).toFixed(d).replace('.',',');
const pc=(v,d=2)=>(v>=0?'+':'−')+Math.abs(v).toFixed(d).replace('.',',')+'%';
const pad=n=>String(n).padStart(2,'0');
const tstr=i=>{const t=T[i];return `${pad(t[0])}.${pad(t[1])}.20${t[2]}, ${pad(t[3])}:00`};
const META={ROSN:{c:'#ffd300',logo:1},SBER:{c:'#21a038'},GAZP:{c:'#0079c2'},LKOH:{c:'#ed1c24'},YNDX:{c:'#fc3f1d'},MGNT:{c:'#d2232a'}};
const IND_C=['var(--ind)','#a77bf3','#e08f05','#26b6c9'],FULL={SMA:'Simple Moving Average',EMA:'Exponential Moving Average'};
const RISK=['','Низкий','Умеренный','Высокий'],RC=['','#1ea977','#f9a605','#e84144'];
const BOLT='<svg viewBox="0 0 14 14" fill="none"><path d="M3.93187 8.16602H6.99669L6.99691 12.8327L10.5712 6.71011C10.7982 6.32123 10.5177 5.83268 10.0674 5.83268H6.99691L6.99669 1.16602L3.42789 7.28894C3.20123 7.67782 3.48175 8.16602 3.93187 8.16602Z" fill="currentColor"/></svg>';
const risk=r=>`<div class="rk">${[1,2,3].map(j=>j<=r?BOLT.replace('<svg',`<svg style="color:${RC[r]}"`):BOLT.replace('<svg','<svg class="e"')).join('')}</div>`;
const NAV={reset:'<path d="M3.5 8a4.5 4.5 0 1 0 1.32-3.18M3.5 3v2.2h2.2" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>',
 left:'<path d="M9.5 4L5.5 8l4 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>',
 zout:'<path d="M4 8h8" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>',
 zin:'<path d="M4 8h8M8 4v8" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>',
 right:'<path d="M6.5 4l4 4-4 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>',
 end:'<path d="M4.5 4l4 4-4 4M11.5 4v8" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>'};
const nav=k=>`<svg width="16" height="16" viewBox="0 0 16 16" fill="none">${NAV[k]}</svg>`;
const bez=(x1,y1,x2,y2)=>t=>{let a=0,b=1,u=t;for(let i=0;i<30;i++){u=(a+b)/2;const x=3*(1-u)*(1-u)*u*x1+3*(1-u)*u*u*x2+u*u*u;if(x<t)a=u;else b=u}return 3*(1-u)*(1-u)*u*y1+3*(1-u)*u*u*y2+u*u*u};
const EO=bez(0,0,.58,1);
const sma=(a,n)=>a.map((_,i)=>{if(i<n-1)return null;let s=0;for(let j=i-n+1;j<=i;j++)s+=a[j];return s/n});
const ema=(a,n)=>{const k=2/(n+1);let e=null;return a.map((v,i)=>{if(i<n-1)return null;if(e===null){e=a.slice(0,n).reduce((s,x)=>s+x,0)/n;return e}e=v*k+e*(1-k);return e})};
const MA=(k,a,n)=>k==='EMA'?ema(a,n):sma(a,n);
const SIGP='M11.67 10.92C11.67 10.64 11.89 10.42 12.17 10.42H15.83L15.18 9.85C14.9 9.6 14.62 9.35 14.36 9.08C12.94 7.7 11.74 6.11 10.79 4.37L10 2.92L9.21 4.37C8.26 6.11 7.06 7.7 5.64 9.08C5.38 9.35 5.1 9.6 4.82 9.85L4.17 10.42H7.83C8.11 10.42 8.33 10.64 8.33 10.92V11.25C8.33 12.17 9.08 12.92 10 12.92C10.92 12.92 11.67 12.17 11.67 11.25V10.92Z';
function signals(cl,m,dir){const sig=[];let pos=false;for(let i=1;i<cl.length;i++){if(m[i]==null||m[i-1]==null)continue;
 const up=cl[i-1]<=m[i-1]&&cl[i]>m[i],dn=cl[i-1]>=m[i-1]&&cl[i]<m[i];const en=dir>0?up:dn,ex=dir>0?dn:up;
 if(!pos&&en){pos=true;sig.push([i,dir>0?1:-1])}else if(pos&&ex){pos=false;sig.push([i,dir>0?-1:1])}}return sig}

function mount(root){
 root.innerHTML='<div class="hsg-s"></div>';const S=root.firstChild;
 const fit=()=>root.style.setProperty('--k',root.clientWidth/1072);fit();new ResizeObserver(fit).observe(root);
 const st={th:Q.get('th')==='lt'?'lt':'dk',inst:'ROSN',s:12,end:0,yz:1,type:'c',mode:'idle',f:0,modal:null,how:false,hov:-1,leg:true,per:{},grp:'#e76c6c',closed:false,sgList:new Map(),spOpen:null};
 const P=()=>st.per[st.inst]||(st.per[st.inst]={inds:[],gone:{L:0,S:0}});
 const I=()=>D.inst[st.inst],N=()=>I().c.length;st.end=N()-1;

 S.innerHTML=`<div class="wf">
  <div class="hd" data-hd><button class="ch" data-a="grp" aria-label="Группа связи"><i></i><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M9.47509 10.6438C9.62047 10.4669 9.87091 10.451 10.0345 10.6083L12 12.498L13.9655 10.6083C14.1291 10.451 14.3795 10.4669 14.5249 10.6438C14.6703 10.8208 14.6556 11.0916 14.492 11.2489L12.2632 13.3917C12.1131 13.5361 11.8869 13.5361 11.7368 13.3917L9.50799 11.2489C9.34444 11.0916 9.3297 10.8208 9.47509 10.6438Z" fill="#fff"/></svg></button>
   <button class="mid" data-a="inst"><div class="sym" data-sym></div><div class="tx"><span data-tk>ROSN</span><i></i><span>MOEX</span></div></button>
   <button class="ib hx" data-a="close" aria-label="Закрыть">${ic('hx')}</button></div>
  <div class="cv"></div>
  <svg class="chs" width="1072" height="632" data-chs></svg>
  <div data-lbl></div>
  <div class="pt" data-pt><svg width="51" height="20" viewBox="0 0 51 20"><path data-ptp d=""/></svg><span data-ptv></span></div>
  <div class="pb" data-pb></div><div class="tl" data-tlz><div class="rub"></div></div>
  <div data-tlbl></div>
  <div class="lbl" style="left:1035.5px;top:610px">RUB</div>
  <div class="pl" data-pl></div>
  <div class="xh" data-xh><div class="xv" data-xv></div><div class="xhz" data-xhz></div><div class="xp" data-xp></div><div class="xt" data-xt></div></div>
  <div class="nz" data-nz></div>
  <div class="nv" data-nv>${[['reset',0,'Сбросить масштаб'],['left',44,'Влево'],['zout',80,'Уменьшить'],['zin',112,'Увеличить'],['right',148,'Вправо'],['end',192,'К последнему бару']].map(([k,x,t])=>`<button data-nav="${k}" style="left:${x}px" aria-label="${t}">${nav(k)}</button>`).join('')}</div>
  <div class="tb"><div class="tg tf">1Ч</div><div class="tg">${ic('tb0')}</div><button class="tg" data-a="type" aria-label="Тип графика">${ic('tb1')}</button><div class="tg">${ic('tb2')}</div><div class="tg">${ic('tb3')}</div><button class="tg" data-a="fx" aria-label="Индикаторы">${ic('tb4')}</button></div>
  <div class="ohlc" data-ohlc></div>
  <div class="leg" data-leg></div>
  <div class="ob" data-ob><i></i></div>
  <button class="mg" data-a="magic" aria-label="Подобрать оптимальный индикатор"><div class="bgw"></div><div class="sw"><i></i></div><div class="gl"><i></i></div><div class="rg"><i></i></div><div class="star">${ic('star')}</div></button>
  <div class="tip" data-tip>Подобрать оптимальный индикатор<svg width="5" height="10" viewBox="0 0 5 10"><path d="M5 5C0 3 0 0 0 0V10C0 10 0 7 5 5Z" fill="currentColor"/></svg></div>
  <div class="pg" data-pg><div class="in"><div class="num"><span data-pn>0</span><span>%</span></div><div class="trk"><i data-pbar></i></div><button class="ib" data-a="cancel" aria-label="Остановить подбор">${ic('hx')}</button></div></div>
  <div class="rs" data-rs></div>
  <div class="md" data-md></div>
  <div class="ot" data-ot><svg width="16" height="8" viewBox="0 0 16 8"><path d="M8 0C9 0 10 1 11 2.2L16 8H0L5 2.2C6 1 7 0 8 0Z" fill="currentColor"/></svg><div class="m" data-otm></div></div>
  <div class="pop" data-pop></div>
  <div class="sp" data-sp role="dialog" aria-label="Сигналы в группе"></div>
  <div class="closed" data-closed><div>График закрыт</div><button class="btn sec" data-a="reopen">Вернуть график</button></div>
 </div>`;
 const $=q=>S.querySelector(q);
 const E={chs:$('[data-chs]'),lbl:$('[data-lbl]'),tlbl:$('[data-tlbl]'),pt:$('[data-pt]'),ptp:$('[data-ptp]'),ptv:$('[data-ptv]'),pl:$('[data-pl]'),xh:$('[data-xh]'),xv:$('[data-xv]'),xhz:$('[data-xhz]'),xp:$('[data-xp]'),xt:$('[data-xt]'),
  ohlc:$('[data-ohlc]'),leg:$('[data-leg]'),mg:$('.mg'),tip:$('[data-tip]'),pg:$('[data-pg]'),pn:$('[data-pn]'),pbar:$('[data-pbar]'),rs:$('[data-rs]'),md:$('[data-md]'),ob:$('[data-ob]'),ot:$('[data-ot]'),otm:$('[data-otm]'),pop:$('[data-pop]'),sp:$('[data-sp]'),nv:$('[data-nv]'),sym:$('[data-sym]'),tk:$('[data-tk]'),closed:$('[data-closed]'),ch:$('.ch')};


 /* ---------- signals: merge, stack on zoom-out (1:1 with the case scene «Группировка при отдалении») ---------- */
 const STK='M9.99959 -18.541L10.5918 -17.3242C11.1944 -16.086 11.9652 -14.937 12.8823 -13.9098L14.6758 -11.9011C18.2824 -7.86176 15.4152 -1.45801 10 -1.45801C4.58482 -1.45801 1.71763 -7.86175 5.32422 -11.9011L7.11673 -13.9088C8.0345 -14.9366 8.80572 -16.0865 9.40846 -17.3257L9.99959 -18.541Z';
 const EB={b2:[.22,1.19,.3,1.25],b4:[.11,1.17,.26,1.23]};
 function bz(e,x){const[x1,y1,x2,y2]=e,cx=t=>((1-3*x2+3*x1)*t+(3*x2-6*x1))*t*t+3*x1*t,cy=t=>((1-3*y2+3*y1)*t+(3*y2-6*y1))*t*t+3*y1*t;
  let lo=0,hi=1,t=x;for(let k=0;k<30;k++){const v=cx(t);if(Math.abs(v-x)<1e-6)break;if(v<x)lo=t;else hi=t;t=(lo+hi)/2}return cy(t)}
 const RMQ=matchMedia('(prefers-reduced-motion: reduce)');
 let SG=[],SGmap=new Map(),SGanim=null,SGraf=0;
 function sigCollect(ind,m,g){const{d,X,Y,w}=g,j=P().inds.indexOf(ind);
  for(const [i,t] of signals(d.c,m,ind.dir||1)){const x=X(i)+w/2;if(x<-30||x>1048)continue;
   const k=i+':'+t,o=SG.find(q=>q.k===k);const dot={c:ind.c,lab:ind.k+' ('+ind.n+')',born:ind.born};
   if(o)o.dots.push(dot);else SG.push({k,i,t,x,y:t>0?Y(d.l[i])+3:Y(d.h[i])-3,dots:[dot]})}}
 function sigLayout(){const groups=new Map();   // stack id → members; same direction, arrows closer than their width
  for(const t of[1,-1]){const L=SG.filter(q=>q.t===t).sort((a,b)=>a.x-b.x);let cur=[];
   const flush=()=>{if(cur.length>1){const id=cur.map(q=>q.k).join('|');groups.set(id,cur)}cur=[]};
   for(const q of L){if(cur.length&&q.x-cur[cur.length-1].x>=22)flush();cur.push(q)}flush()}
  const of=new Map();groups.forEach((ms,id)=>ms.forEach(q=>of.set(q.k,id)));
  const ctr=ms=>({x:ms.reduce((a,q)=>a+q.x,0)/ms.length,y:ms[0].t>0?Math.max(...ms.map(q=>q.y)):Math.min(...ms.map(q=>q.y)),t:ms[0].t});
  return{groups,of,ctr}}
 function arrowSvg(q,x,y,op,sc=1,an=''){const f=q.t>0?1.25*sc:-1.25*sc;
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(1.25*sc).toFixed(3)} ${f.toFixed(3)}) translate(-10 0)" opacity="${op.toFixed(3)}"><g${an}>${q.dots.map((d,n)=>`<circle cx="10" cy="${(15.42+n*4.2).toFixed(2)}" r="1.67" fill="${d.c}" opacity=".7"/>`).join('')}<path d="${SIGP}" fill-rule="evenodd" fill="var(${q.t>0?'--up':'--dn'})"/></g></g>`}
 function stackSvg(id,c,n,sc,op){const up=c.t>0,pr=st.spOpen===id,k=1.25*sc,cy=c.y+(up?1:-1)*12.3*k;
  return `<g class="stk${pr?' pr':''}${up?'':' dn'}" data-a="stk" data-g="${id}" role="button" aria-label="Группа из ${n} сигналов" opacity="${op.toFixed(3)}">
   <g transform="translate(${c.x.toFixed(1)} ${c.y.toFixed(1)}) scale(${k.toFixed(3)} ${((up?1:-1)*k).toFixed(3)}) translate(-10 20)"><path d="${STK}"/></g>
   <text x="${c.x.toFixed(1)}" y="${cy.toFixed(1)}" dy=".35em" text-anchor="middle" font-size="${(9.5*sc).toFixed(2)}" font-weight="600">${n}</text></g>`}
 function sigDraw(g){const now=performance.now(),L=sigLayout();let out='';
  // grouping changed → animate: members slide into the stack and fade, the stack pops (b2) after them; reverse on zoom-in
  const sig=[...L.of.keys()].sort().join(',');
  if(st.sgSig!==undefined&&sig!==st.sgSig&&!RMQ.matches)SGanim={t0:now,prev:SGmap};
  st.sgSig=sig;SGmap=L.of;
  const A=SGanim,p=A?Math.min(1,(now-A.t0)/700):1;if(A&&p>=1)SGanim=null;
  const pos=new Map(SG.map(q=>[q.k,q]));
  const prevG=new Map();if(A)A.prev.forEach((id,k)=>{if(pos.has(k)){if(!prevG.has(id))prevG.set(id,[]);prevG.get(id).push(pos.get(k))}});
  const cont=id=>{if(!A)return true;const ms=L.groups.get(id);return ms.some(q=>A.prev.has(q.k))};
  const kept=new Set();if(A)L.groups.forEach(ms=>ms.forEach(q=>{const o=A.prev.get(q.k);if(o)kept.add(o)}));
  const e1=x=>1-Math.pow(1-Math.min(1,Math.max(0,x)),3);
  for(const q of SG){const ng=L.of.get(q.k),pg=A?A.prev.get(q.k):undefined;
   const age=q.dots[0].born?now-q.dots[0].born:1e9,dl=200+SG.indexOf(q)*40-age,an=dl>-320?` class="sgin" style="animation-delay:${dl.toFixed(0)}ms"`:'';
   if(ng&&(!A||pg===ng))continue;   // sits in a stack
   if(ng&&pg)continue;
   if(ng){const c=L.ctr(L.groups.get(ng)),k=e1(p/.7);out+=arrowSvg(q,q.x+(c.x-q.x)*k,q.y+(c.y-q.y)*k,1-Math.min(1,p/.7));continue}
   if(pg&&prevG.get(pg)&&prevG.get(pg).length>1){const c=L.ctr(prevG.get(pg)),k=e1((p-.15)/.6);out+=arrowSvg(q,c.x+(q.x-c.x)*k,c.y+(q.y-c.y)*k,Math.min(1,Math.max(0,(p-.15)/.4)));continue}
   out+=arrowSvg(q,q.x,q.y,1,1,an)}
  // stacks leaving (zoom-in): shrink to .2 and fade in the first 150 ms
  if(A)prevG.forEach((ms,id)=>{if(L.groups.has(id)||kept.has(id)||ms.length<2)return;const k=Math.min(1,p/.21);if(k<1)out+=stackSvg(id,L.ctr(ms),ms.length,1-.8*k,1-k)});
  L.groups.forEach((ms,id)=>{const fresh=!cont(id);let sc=1,op=1;
   if(fresh){const k=(p-.4)/.29;sc=k<=0?.2:.2+.8*bz(EB.b2,Math.min(1,k));op=Math.min(1,Math.max(0,k))}
   out+=stackSvg(id,L.ctr(ms),ms.length,sc,op)});
  if(st.spOpen&&!L.groups.has(st.spOpen)){const any=st.spOpen.split('|'),nid=[...L.groups.keys()].find(id=>id.split('|').some(k=>any.includes(k)));if(nid){st.spOpen=nid;E.sp.innerHTML=spHtml(L.groups.get(nid))}}
  if(st.spOpen&&!L.groups.has(st.spOpen))spClose();else if(st.spOpen)spPlace(L.ctr(L.groups.get(st.spOpen)));
  st.sgList=L.groups;SG=[];
  if(SGanim&&!SGraf)SGraf=requestAnimationFrame(()=>{SGraf=0;render()});
  return out}
 function spHtml(ms){return `<svg class="spn" width="16" height="8" viewBox="0 0 16 8"><path d="M0 8 L8 0 L16 8Z" fill="currentColor"/></svg><div class="spl">${ms.map(q=>{const up=q.t>0,dd=q.dots[0];
   return `<div class="spc"><div class="spb"><svg width="20" height="20" viewBox="0 0 20 20"${up?'':' style="transform:scaleY(-1)"'}>${q.dots.map((d,n)=>`<circle cx="10" cy="${(15.42+n*4.2).toFixed(2)}" r="1.67" fill="${d.c}" opacity=".7"/>`).join('')}<path d="${SIGP}" fill-rule="evenodd" fill="var(${up?'--up':'--dn'})"/></svg></div><div class="spx"><b>${up?'Цена пересекла линию снизу вверх':'Цена пересекла линию сверху вниз'}</b><span>${q.dots.map(d=>d.lab).join(', ')}<i>·</i>${pad(T[q.i][3])}:00</span></div></div>`}).join('')}</div>`}
 function spPlace(c){const W=264,x=Math.max(8,Math.min(1018-W-8,c.x-W/2)),y=c.t>0?c.y+30:c.y+6;E.sp.style.left=x+'px';E.sp.style.top=y+'px';E.sp.querySelector('.spn').style.left=(c.x-x-8)+'px'}
 function spOpen(id){const ms=st.sgList.get(id);if(!ms)return;st.spOpen=id;E.sp.innerHTML=spHtml(ms);spPlace(sigLayoutCtr(ms));E.sp.classList.add('on');render()}
 function sigLayoutCtr(ms){return{x:ms.reduce((a,q)=>a+q.x,0)/ms.length,y:ms[0].t>0?Math.max(...ms.map(q=>q.y)):Math.min(...ms.map(q=>q.y)),t:ms[0].t}}
 function spClose(){if(!st.spOpen)return;st.spOpen=null;E.sp.classList.remove('on')}
 /* ---------- chart ---------- */
 let G=null;
 function geo(){const d=I(),n=N(),s=st.s,w=Math.max(1,Math.round(s*2/3)),X=i=>952+(i-st.end)*s;
  const vis=[];for(let i=0;i<n;i++){const x=X(i);if(x+w>=0&&x<1018)vis.push(i)}
  let hi=-1e9,lo=1e9,vm=1;for(const i of vis){hi=Math.max(hi,d.h[i]);lo=Math.min(lo,d.l[i]);vm=Math.max(vm,d.v[i])}
  if(!vis.length){hi=d.c[n-1]*1.01;lo=d.c[n-1]*.99}
  const NICE=[.01,.02,.05,.1,.2,.25,.5,1,2,2.5,5,10,20,25,50,100,200,250,500,1000];
  let step=NICE.find(v=>(hi-lo)*64/v<=300)||1000;const k=64/step*st.yz,mid=(hi+lo)/2;
  const Y=p=>322.5-(p-mid)*k,PY=y=>mid-(y-322.5)/k;
  return G={d,n,s,w,X,Y,PY,vis,step,vm,k}}
 function render(){const g=geo(),{d,n,s,w,X,Y,vis,step,vm}=g;let h='<defs><clipPath id="hsc"><rect x="0" y="32" width="1018" height="568"/></clipPath></defs><g clip-path="url(#hsc)">';
  /* horizontal grid + price labels */
  let lb='';const p0=Math.ceil(g.PY(600)/step)*step;
  for(let p=p0;Y(p)>=32-1e-6;p+=step){const y=Y(p);if(y<=600){h+=`<rect x="0" y="${(y-.5).toFixed(2)}" width="1018" height="1" fill="rgba(var(--n),.16)"/>`;if(y>40&&y<592)lb+=`<div class="lbl" style="left:1026px;top:${(y-6.5).toFixed(2)}px">${f2(p)}</div>`}}
  /* time labels every k bars, aligned to the last bar */
  const every=Math.max(1,Math.ceil(44/s));let tl='';
  for(let i=n-1;i>=0;i-=every){const cx=X(i)+w/2;if(cx<-20)break;if(cx>1018)continue;h+=`<rect x="${(cx-.5).toFixed(2)}" y="32" width="1" height="568" fill="rgba(var(--n),.16)"/>`;if(cx>14&&cx<1004)tl+=`<div class="lbl" style="left:${(cx-13.5).toFixed(2)}px;top:610px;width:27px;text-align:center">${pad(T[i][3])}:00</div>`}
  /* volume */
  for(const i of vis){const vh=d.v[i]/vm*64;h+=`<rect x="${X(i)}" y="${(600-vh).toFixed(2)}" width="${w}" height="${vh.toFixed(2)}" fill="var(--vol)"/>`}
  /* candles / line */
  if(st.type==='c'){for(const i of vis){const o=d.o[i],c=d.c[i],x=X(i),col=c>o?'var(--cg)':c<o?'var(--cr)':'var(--cd)';
    const yt=Y(Math.max(o,c)),bh=Math.max(1,Y(Math.min(o,c))-yt);
    h+=`<rect x="${x+w/2-.5}" y="${Y(d.h[i]).toFixed(2)}" width="1" height="${(Y(d.l[i])-Y(d.h[i])).toFixed(2)}" fill="${col}"/><rect x="${x}" y="${yt.toFixed(2)}" width="${w}" height="${bh.toFixed(2)}" fill="${col}"/>`}}
  else h+=`<polyline fill="none" stroke="var(--ind)" stroke-width="1.5" stroke-linejoin="round" points="${vis.map(i=>`${X(i)+w/2},${Y(d.c[i]).toFixed(2)}`).join(' ')}"/>`;
  /* indicators */
  for(const ind of P().inds){if(ind.hid)continue;const m=MA(ind.k,d.c,ind.n);const pts=vis.filter(i=>m[i]!=null).map(i=>`${X(i)+w/2},${Y(m[i]).toFixed(2)}`);
   h+=`<polyline fill="none" stroke="${ind.c}" stroke-width="1" stroke-linejoin="round" points="${pts.join(' ')}"/>`;
   if(ind.sig)sigCollect(ind,m,g)}
  h+=sigDraw(g);
  /* last price line */
  const lc=d.c[n-1],ly=Y(lc),up=lc>=d.o[n-1];
  h+=`<line x1="0" x2="1018" y1="${ly.toFixed(2)}" y2="${ly.toFixed(2)}" stroke="${up?'var(--cg)':'var(--cr)'}" stroke-dasharray="1 2"/></g>`;
  E.chs.innerHTML=h;E.lbl.innerHTML=lb;E.tlbl.innerHTML=tl;
  E.pt.style.top=(ly-10).toFixed(2)+'px';E.pt.style.display=ly>32&&ly<600?'':'none';
  E.ptp.setAttribute('d','M0 10L7 2.5C8.2 1 9 0 11 0H47C49.2 0 51 1.8 51 4V16C51 18.2 49.2 20 47 20H11C9 20 8.2 19 7 17.5Z');E.ptp.setAttribute('fill',up?'var(--cg)':'var(--cr)');E.ptv.textContent=f2(lc);
  ohlc(st.hov>=0?st.hov:n-1);legend()}
 function ohlc(i){const d=I(),dir=d.c[i]>=d.o[i],ch=i>0?(d.c[i]/d.c[i-1]-1)*100:0,f=v=>f2(v,1);
  E.ohlc.innerHTML=`<div class="${dir?'':'dn'}"><b>O</b><span>${f(d.o[i])}</span><b>H</b><span>${f(d.h[i])}</span><b>L</b><span>${f(d.l[i])}</span><b>C</b><span>${f(d.c[i])}</span><b>${ch>=0?'↑':'↓'}</b><span>${f2(Math.abs(ch))}%</span></div><div><b>V</b><span class="w">${d.v[i]}K</span><span class="w">1Ч, ${tstr(i)}</span></div>`}
 function legend(){const p=P(),i=st.hov>=0?st.hov:N()-1;
  E.leg.innerHTML=(st.leg?p.inds.map((ind,j)=>{const m=MA(ind.k,I().c,ind.n)[i];
   return `<div class="ind${ind.hid?' off':''}${st.popInd===j||st.legHov===j?' on':''}" style="--c:${ind.c}" data-ind="${j}"><div class="nm"><b>${ind.k}</b><span>(${ind.n}, 0, CLOSE)</span></div><span class="vl">${m==null?'—':f2(m)}</span>
   <div class="bt"><button class="cb" data-ia="hid" aria-label="${ind.hid?'Показать':'Скрыть'}" aria-pressed="${!!ind.hid}">${ind.hid?icx('eye'):ic('eye')}</button><button class="cb" data-ia="sig" aria-label="Сигналы на графике" aria-pressed="${!!ind.sig}">${ind.sig?ic('signals'):icx('signals')}</button><button class="cb" data-ia="set" aria-label="Настройки">${ic('gear')}</button><button class="cb del" data-ia="del" aria-label="Удалить">${ic('trash')}</button></div></div>`}).join(''):'')+
   (p.inds.length?`<button class="lsel${st.leg?'':' dn'}" data-a="leg" aria-label="Свернуть легенду">${ic('chevup')}</button>`:'')}

 /* ---------- magic button ---------- */
 let raf=0,tipT=0,doneT=0;
 function magicUI(){const m=st.mode;E.mg.classList.toggle('hide',m!=='idle');E.pg.classList.toggle('on',m==='calc');if(m!=='calc')E.pg.classList.remove('open');
  if(m==='res')results();else E.rs.innerHTML='';if(m!=='res'){st.modal=null}modal()}
 function startCalc(){if(st.mode!=='idle')return;hideTip();obOff();st.used=1;E.mg.classList.remove('hint');st.mode='calc';st.f=0;prog(0);magicUI();void E.pg.offsetWidth;E.pg.classList.add('open');
  const seg=[[0,125/180,2574],[125/180,160/180,1144],[160/180,1,468]];let si=0,t0=performance.now();
  cancelAnimationFrame(raf);const tick=now=>{if(st.mode!=='calc')return;let [a,b,du]=seg[si],u=Math.min(1,(now-t0)/du);prog(a+(b-a)*EO(u));
   if(u>=1){si++;t0=now;if(si>=seg.length){doneT=setTimeout(()=>{if(st.mode==='calc'){P().gone={L:0,S:0};st.mode='res';E.rs.classList.add('in');magicUI()}},250);return}}raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick)}
 function prog(f){st.f=f;E.pbar.style.width=Math.max(4,69*f).toFixed(2)+'px';E.pn.textContent=Math.round(f*100)}
 function cancel(){cancelAnimationFrame(raf);clearTimeout(doneT);st.mode='idle';magicUI()}
 function res(side){const r=I()[side==='L'?'long':'short'];return r}
 function applied(side){const r=res(side);return P().inds.some(x=>x.from===side&&x.k===r.ind&&x.n===r.n)}
 function results(){const g=P().gone;
  E.rs.innerHTML=['L','S'].filter(sd=>!g[sd]).map(sd=>{const r=res(sd),ap=applied(sd);
   return `<div class="cd ${sd}"><div class="h"><i>${ic(sd==='L'?'up':'down')}</i>${sd==='L'?'LONG':'SHORT'}</div><button class="ib x" data-a="dismiss" data-sd="${sd}" aria-label="Закрыть">${ic('close')}</button>
   <div class="il"><b>${r.ind}</b><span>(${r.n}, 0, CLOSE)</span></div><div class="r"><b class="${r.ret<0?'neg':''}">${pc(r.ret)}</b>${risk(r.risk)}</div>
   <div class="bts"><button class="btn sec${st.modal===sd?' on':''}" data-a="more" data-sd="${sd}">Подробнее</button>${ap?'<button class="btn dis" disabled>Добавлен</button>':`<button class="btn pri" data-a="apply" data-sd="${sd}">Применить</button>`}</div></div>`}).join('')}
 function apply(sd){const r=res(sd);if(applied(sd))return;const p=P();const used=p.inds.map(x=>x.c);
  p.inds.push({k:r.ind,n:r.n,c:IND_C.find(c=>!used.includes(c))||IND_C[0],from:sd,dir:sd==='L'?1:-1,sig:true,hid:false,born:performance.now()});st.leg=true;render();results()}
 function modal(){const sd=st.modal;if(!sd){E.md.classList.remove('on');E.md.innerHTML='';return}
  const r=res(sd),L=sd==='L',tk=st.inst;const desc=r.risk>2?`При открытии ${L?'длинных':'коротких'} позиций метод показал высокую доходность, но и глубокую просадку. Используйте его с осторожностью.`:`При открытии ${L?'длинных':'коротких'} позиций метод показал приемлемое соотношение прибылей и убытков.`;
  const body=st.how?`<div class="ds">Магическая кнопка перебирает сигнальные индикаторы SMA и EMA с периодами от 5 до 30 на последних 300 барах текущего инструмента и таймфрейма.</div>
   <div class="ds">Сделка открывается, когда цена закрытия пересекает линию индикатора, и закрывается при обратном пересечении. Для длинных и коротких позиций лучший вариант ищется отдельно.</div>
   <div class="ds">Риск метода зависит от максимальной просадки: до 2,5% — низкий, до 6% — умеренный, выше — высокий.</div>
   <div class="ds">Результат на истории не гарантирует доходность в будущем.</div>`
  :`<div class="ds">${desc}</div>
   <div class="sec"><div class="sh">Результат торговли</div>${[['Открытых позиций',r.trades],['Прибыльных позиций',r.wins],['Максимальная просадка',f2(-r.dd)+'%'],['Суммарная доходность',pc(r.ret)],['Риск метода',RISK[r.risk]],[`Изменение ${tk} за 300 баров`,pc(r.chg,1)]].map(([a,b])=>`<div class="row"><span>${a}</span><span>${b}</span></div>`).join('')}</div>
   <div class="sec"><div class="sh">${FULL[r.ind]}</div>${[['Период',r.n],['Сдвиг',0],['Источник','CLOSE'],['Позиции',L?'Длинные':'Короткие']].map(([a,b])=>`<div class="row"><span>${a}</span><span>${b}</span></div>`).join('')}</div>`;
  E.md.innerHTML=`<div class="mh"><div class="mt"><div class="inc${r.ret<0?' neg':''}">${pc(r.ret)}</div>${risk(r.risk)}</div><div class="ttl">${st.how?'Как работает автоподбор индикатора':`Результат доходности ${L?'длинных':'коротких'} позиций за предыдущие 300 баров`}</div></div>
   <button class="ib x" data-a="mclose" aria-label="Закрыть">${ic('close')}</button>
   <div class="sc"><div class="scl" data-scl>${body}</div><div class="fade"></div></div>
   <div class="ft"><button class="btn txt" data-a="how"><span>${st.how?'Вернуться к результату':'Как это работает'}</span></button></div>`;
  E.md.classList.add('on');thumb($('[data-scl]'))}
 function thumb(list){const box=list.parentNode;const t=document.createElement('div');t.className='thumb';box.appendChild(t);
  let hide=0,drag=null;const k=()=>S.getBoundingClientRect().width/1072||1;
  const show=()=>{t.classList.add('vis');clearTimeout(hide);if(!drag&&!box.matches(':hover'))hide=setTimeout(()=>t.classList.remove('vis'),900)};
  box.addEventListener('mouseenter',()=>{clearTimeout(hide);t.classList.add('vis')});box.addEventListener('mouseleave',()=>{if(!drag)hide=setTimeout(()=>t.classList.remove('vis'),500)});
  t.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();drag={y:e.clientY,s:list.scrollTop};t.setPointerCapture(e.pointerId);t.classList.add('drag')});
  t.addEventListener('pointermove',e=>{if(!drag)return;const h=list.clientHeight,H=list.scrollHeight,th=t.offsetHeight;list.scrollTop=drag.s+(e.clientY-drag.y)/k()*(H-h)/Math.max(1,h-8-th)});
  const end=()=>{drag=null;t.classList.remove('drag');show()};t.addEventListener('pointerup',end);t.addEventListener('pointercancel',end);
  const upd=()=>{const h=list.clientHeight,H=list.scrollHeight;if(H<=h+1){t.style.display='none';return}t.style.display='';const th=Math.max(32,h*h/H);t.style.height=th+'px';t.style.top=(4+(h-8-th)*list.scrollTop/(H-h))+'px'};
  list.onscroll=()=>{upd();show()};requestAnimationFrame(upd)}

 /* hover: tooltip after 0.25s (Tooltip 4064:19462 Step1->Step2, EASE_OUT 0.2s), glow cell under cursor (Flow 4x4) */
 const CELL=['GGYY','GGYY','GGBB','GBBB'],GC={G:['rgba(10,218,128,1)',75.814],Y:['rgba(255,199,89,1)',56],B:['rgba(194,143,255,1)',75.814]};
 const glow=(cx,cy)=>{const c=Math.max(0,Math.min(3,cx)),r=Math.max(0,Math.min(3,cy)),t=CELL[r][c],[col,dm]=GC[t];const s=E.mg.style;s.setProperty('--gx',c*8+4+'px');s.setProperty('--gy',r*8+4+'px');s.setProperty('--gc',col);s.setProperty('--gd',dm+'px')};
 glow(0,0);
 E.mg.addEventListener('pointerenter',()=>{clearTimeout(tipT);tipT=setTimeout(()=>E.tip.classList.add('on'),250)});
 E.mg.addEventListener('pointerleave',hideTip);
 E.mg.addEventListener('pointermove',e=>{const b=E.mg.getBoundingClientRect(),k=b.width/32;glow(Math.floor((e.clientX-b.left)/k/8),Math.floor((e.clientY-b.top)/k/8))});
 function hideTip(){clearTimeout(tipT);E.tip.classList.remove('on')}

 /* ---------- onboarding ---------- */
 let obT=[];
 function obOn(tip=true){E.ob.classList.add('on');if(tip)E.ot.classList.add('on');otBody()}
 function obOff(){obT.forEach(clearTimeout);E.ob.classList.remove('on');E.ot.classList.remove('on','hw','nudge')}
 function otBody(how){E.ot.classList.toggle('hw',!!how);
  E.otm.innerHTML=how?`<div><h3>Как работает автоподбор</h3><p>Перебираем индикаторы SMA и EMA с периодами от 5 до 30 на последних 300 барах и показываем лучший результат на этой истории — отдельно для длинных и коротких позиций.</p></div><div class="bts"><button class="btn sec" data-a="obback">Назад</button><button class="btn pri" data-a="obtry">Попробовать</button></div><button class="ib x" data-a="obclose" aria-label="Закрыть">${ic('close')}</button>`
  :`<div><h3>Автоподбор индикатора</h3><p>Подберёт индикатор под ваш инструмент и покажет, как он отработал бы на&nbsp;истории&nbsp;— с&nbsp;доходностью и&nbsp;риском.</p></div><div class="bts"><button class="btn sec" data-a="obmore">Подробнее</button><button class="btn pri" data-a="obtry">Попробовать</button></div><button class="ib x" data-a="obclose" aria-label="Закрыть">${ic('close')}</button>`}
 function obStart(){obT=[setTimeout(()=>{if(st.mode==='idle')E.ob.classList.add('on'),otBody()},800),setTimeout(()=>{if(st.mode==='idle')E.ot.classList.add('on')},1000)]}

 /* ---------- popovers ---------- */
 function pop(kind,x,y,html){E.pop.dataset.k=kind;E.pop.innerHTML=html;E.pop.style.left=x+'px';E.pop.style.top=y+'px';E.pop.classList.add('on');E.pop.className='pop on'+(kind==='set'?' set':'')}
 function popOff(){E.pop.classList.remove('on');E.pop.dataset.k='';$('.mid').classList.remove('on');E.ch.classList.remove('on');if(st.popInd!=null){st.popInd=null;legend()}}
 const symH=t=>META[t].logo?`<img src="${IMG}logo.svg" alt="">`:`<span class="lg" style="background:${META[t].c}">${t.slice(0,2)}</span>`;
 function instList(q=''){const L=Object.keys(D.inst).filter(t=>!q||t.toLowerCase().includes(q.toLowerCase())||D.inst[t].name.toLowerCase().includes(q.toLowerCase()));
  return L.length?L.map(t=>{const d=D.inst[t],n=d.c.length,ch=(d.c[n-1]/d.c[n-10]-1)*100;return `<button class="mi${t===st.inst?' on':''}" data-a="pick" data-t="${t}"><span class="sm" style="background:${META[t].c}">${META[t].logo?`<img src="${IMG}logo.svg" alt="" width="20" height="20">`:t.slice(0,2)}</span><span class="nmx">${t}<small>${d.name}</small></span><span class="r ${ch>=0?'up':'dn'}">${f2(d.c[n-1])} · ${pc(ch)}</span></button>`}).join(''):'<div class="emp">Ничего не найдено</div>'}
 function openInst(){pop('inst',410,32,`<div style="width:252px"><label class="srch">${ic('search')}<input data-q placeholder="Поиск инструмента"></label><div data-il>${instList()}</div></div>`);$('.mid').classList.add('on');
  const inp=$('[data-q]');inp.addEventListener('input',()=>{$('[data-il]').innerHTML=instList(inp.value)});setTimeout(()=>inp.focus(),0)}
 function pickInst(t){if(t===st.inst){popOff();return}cancelAnimationFrame(raf);clearTimeout(doneT);st.inst=t;st.mode='idle';st.modal=null;st.s=12;st.yz=1;st.end=N()-1;st.hov=-1;
  E.sym.innerHTML=symH(t)+ic('search');E.tk.textContent=t;popOff();render();magicUI()}
 function openSet(j){const ind=P().inds[j];st.popInd=j;legend();const el=E.leg.querySelector(`[data-ind="${j}"]`);const y=80+el.offsetTop+28;
  pop('set',8,y,`<h4>${FULL[ind.k]}</h4><div class="fr">Период<div class="stp"><button data-a="per" data-d="-1">−</button><span data-pv>${ind.n}</span><button data-a="per" data-d="1">+</button></div></div><div class="fr">Источник<span style="color:var(--t1)">CLOSE</span></div><div class="fr">Сигналы на графике<button class="cb" data-a="sigt" aria-pressed="${!!ind.sig}">${ind.sig?ic('signals'):icx('signals')}</button></div>`)}
 function openFx(){pop('fx',198,76,`<div style="width:236px">${['SMA','EMA'].map(k=>`<button class="mi" data-a="addind" data-k="${k}">${FULL[k]}<span class="r">${k}</span></button>`).join('')}</div>`)}
 function openGrp(){E.ch.classList.add('on');pop('grp',4,30,`<div class="grp">${['#e76c6c','#f9a605','#1ea977','#4d93f9','#a77bf3'].map(c=>`<button data-a="gset" data-c="${c}" class="${c===st.grp?'on':''}" style="background:${c}" aria-label="Группа"></button>`).join('')}</div>`)}

 /* ---------- events ---------- */
 E.leg.addEventListener('pointerover',e=>{const r=e.target.closest('.ind'),h=r?+r.dataset.ind:null;if(h===st.legHov)return;st.legHov=h;E.leg.querySelectorAll('.ind').forEach(el=>{const j=+el.dataset.ind;el.classList.toggle('on',j===h||j===st.popInd)})});
 E.leg.addEventListener('pointerleave',()=>{if(st.legHov!=null){st.legHov=null;legend()}});
 S.addEventListener('click',e=>{const b=e.target.closest('[data-a],[data-nav],[data-ia],[data-ind],[data-hd]');
  // signal stack: toggles its list (like the case scene); a click elsewhere closes it
  {const sk=e.target.closest('[data-a="stk"]');if(sk){const id=sk.dataset.g;if(st.spOpen===id){spClose();render()}else spOpen(id);return}if(st.spOpen&&!e.target.closest('.sp')){spClose();render()}}
  if(E.pop.classList.contains('on')&&!e.target.closest('.pop')&&!(b&&['inst','grp','fx'].includes(b.dataset.a)))popOff();
  // a click outside the hint no longer dismisses it (people lost the way in): the hint nods and the button pulses instead
  if(E.ot.classList.contains('on')&&!e.target.closest('.ot')&&!(b&&b.dataset.a==='magic')){E.ot.classList.remove('nudge');void E.ot.offsetWidth;E.ot.classList.add('nudge');E.mg.classList.add('hint')}
  if(!b)return;
  if(b.dataset.nav){const k=b.dataset.nav;if(k==='reset'){st.s=12;st.end=N()-1;st.yz=1}else if(k==='left')st.end-=Math.round(120/st.s);else if(k==='right')st.end+=Math.round(120/st.s);else if(k==='zin')st.s=Math.min(30,st.s*1.25);else if(k==='zout')st.s=Math.max(4,st.s/1.25);else st.end=N()-1;clampEnd();render();return}
  if(b.dataset.ia){const j=+b.closest('[data-ind]').dataset.ind,ind=P().inds[j],a=b.dataset.ia;
   if(a==='hid')ind.hid=!ind.hid;else if(a==='sig')ind.sig=!ind.sig;else if(a==='set'){openSet(j);e.stopPropagation();return}else{P().inds.splice(j,1);popOff();if(st.mode==='res')results()}
   render();return}
  if(b.dataset.ind!=null&&!b.dataset.a){openSet(+b.dataset.ind);return}
  if(b.dataset.hd!=null&&e.target===b){st.th=st.th==='lt'?'dk':'lt';root.classList.toggle('lt',st.th==='lt');return}
  const a=b.dataset.a,sd=b.dataset.sd;
  ({magic:startCalc,cancel,
   dismiss:()=>{P().gone[sd]=1;if(st.modal===sd)st.modal=null;if(P().gone.L&&P().gone.S){st.mode='idle';E.rs.classList.remove('in');magicUI()}else{results();modal()}},
   more:()=>{st.modal=st.modal===sd?null:sd;st.how=false;results();modal()},
   apply:()=>apply(sd),mclose:()=>{st.modal=null;results();modal()},how:()=>{st.how=!st.how;modal()},
   leg:()=>{st.leg=!st.leg;legend()},type:()=>{st.type=st.type==='c'?'l':'c';b.classList.toggle('on',st.type==='l');render()},
   inst:()=>{if(E.pop.dataset.k==='inst')popOff();else{popOff();openInst()}},pick:()=>pickInst(b.dataset.t),
   fx:()=>{if(E.pop.dataset.k==='fx')popOff();else{popOff();openFx()}},addind:()=>{const p=P(),used=p.inds.map(x=>x.c);p.inds.push({k:b.dataset.k,n:20,c:IND_C.find(c=>!used.includes(c))||IND_C[1],sig:false,hid:false,dir:1});st.leg=true;popOff();render()},
   per:()=>{const ind=P().inds[st.popInd];ind.n=Math.max(2,Math.min(200,ind.n+ +b.dataset.d));$('[data-pv]').textContent=ind.n;render();if(st.mode==='res')results()},
   sigt:()=>{const ind=P().inds[st.popInd];ind.sig=!ind.sig;b.innerHTML=ind.sig?ic('signals'):icx('signals');b.setAttribute('aria-pressed',ind.sig);render()},
   grp:()=>{if(E.pop.dataset.k==='grp')popOff();else{popOff();openGrp()}},gset:()=>{st.grp=b.dataset.c;E.ch.style.setProperty('--grp',st.grp);popOff()},
   close:()=>{st.closed=true;cancel();E.closed.classList.add('on')},reopen:()=>{st.closed=false;E.closed.classList.remove('on')},
   obclose:()=>{obOff();if(!st.used)E.mg.classList.add('hint')},obtry:()=>{obOff();startCalc()},obmore:()=>otBody(true),obback:()=>otBody(false)}[a]||(()=>{}))()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){popOff();obOff();if(st.modal){st.modal=null;results();modal()}}});
 const clampEnd=()=>{st.end=Math.max(Math.min(20,N()-1),Math.min(N()-1+Math.floor(60/st.s),st.end))};
 /* crosshair, pan, wheel zoom */
 let drag=null;const loc=e=>{const b=S.getBoundingClientRect(),k=b.width/1072;return [(e.clientX-b.left)/k,(e.clientY-b.top)/k]};
 E.pl.addEventListener('pointerdown',e=>{if(e.button)return;drag={x:loc(e)[0],end:st.end};E.pl.setPointerCapture(e.pointerId);E.pl.classList.add('drag')});
 E.pl.addEventListener('pointermove',e=>{const [x,y]=loc(e);if(drag){st.end=drag.end-(x-drag.x)/st.s;clampEnd();render()}cross(x,y)});
 const up=()=>{drag=null;E.pl.classList.remove('drag')};E.pl.addEventListener('pointerup',up);E.pl.addEventListener('pointercancel',up);
 E.pl.addEventListener('pointerleave',()=>{if(drag)return;E.xh.classList.remove('on');st.hov=-1;ohlc(N()-1);legend()});
 E.pl.addEventListener('wheel',e=>{e.preventDefault();st.s=Math.max(4,Math.min(30,st.s*(e.deltaY>0?.9:1.1)));clampEnd();render()},{passive:false});
 function cross(x,y){const g=G;let i=Math.round((x-952-g.w/2)/st.s+st.end);i=Math.max(0,Math.min(N()-1,i));const cx=g.X(i)+g.w/2;
  st.hov=i;E.xh.classList.add('on');E.xv.style.left=(cx-.5)+'px';E.xhz.style.top=(y-.5)+'px';E.xp.style.top=(y-10)+'px';E.xp.textContent=f2(g.PY(y));E.xt.style.left=(cx-46)+'px';E.xt.textContent=tstr(i);ohlc(i);legend()}
 /* price/time scale drag */
 const scaleDrag=(el,fn)=>{let d0=null;el.addEventListener('pointerdown',e=>{d0={p:loc(e),s:st.s,yz:st.yz};el.setPointerCapture(e.pointerId)});
  el.addEventListener('pointermove',e=>{if(!d0)return;fn(loc(e),d0);render()});el.addEventListener('pointerup',()=>d0=null);el.addEventListener('dblclick',()=>{st.yz=1;st.s=12;render()})};
 scaleDrag($('[data-pb]'),(p,d)=>{st.yz=Math.max(.3,Math.min(4,d.yz*Math.exp((p[1]-d.p[1])/-150)))});
 scaleDrag($('[data-tlz]'),(p,d)=>{st.s=Math.max(4,Math.min(30,d.s*Math.exp((p[0]-d.p[0])/200)));clampEnd()});
 /* navbar appears near the bottom of the chart (.Navbar animation, Step 2) */
 let nvT=0;const nvOn=()=>{clearTimeout(nvT);E.nv.classList.add('on')},nvOff=()=>{nvT=setTimeout(()=>E.nv.classList.remove('on'),300)};
 S.addEventListener('pointermove',e=>{const [x,y]=loc(e);if(y>=520&&y<600&&x<1018)nvOn();else if(!e.target.closest('.nv'))nvOff()});
 S.addEventListener('pointerleave',nvOff);

 root.classList.toggle('lt',st.th==='lt');E.sym.innerHTML=symH('ROSN')+ic('search');render();magicUI();
 if(Q.get('onb')==='1'&&!Q.get('s'))obStart();
 /* test API */
 root._t={st,E,startCalc,prog,apply,results,modal,magicUI,obOn,otBody,glow,render,
  freezeCalc(f){st.mode='calc';magicUI();E.pg.classList.add('open');prog(f)},
  showRes(){P().gone={L:0,S:0};st.mode='res';magicUI()}};
}
document.querySelectorAll('.hsg').forEach(mount);

/* ?s=<state> test states (frozen, no transitions) */
const s=Q.get('s');
if(s){document.documentElement.classList.add('hp-test');const R=document.querySelector('.hsg'),t=R._t;
 const lt=s[0]==='l'||s[0]==='h'||s[0]==='g';if(lt){t.st.th='lt';R.classList.add('lt')}if(Q.get('iso'))R.classList.add('iso');
 const k=s.replace(/^[dlhg]/,'');
 const S={'0':()=>{},'1':()=>{t.E.mg.classList.add('hv');t.E.tip.classList.add('on');t.glow(+(Q.get('cx')||1),+(Q.get('cy')||1))},
  '2':()=>t.freezeCalc(.25),'3':()=>t.showRes(),'4':()=>{t.showRes();t.st.modal='L';t.results();t.modal()},
  '5':()=>{t.showRes();t.apply('L')},'6':()=>{t.showRes();t.st.modal='L';t.st.how=true;t.results();t.modal()}};
 const O={o1:()=>t.obOn(false),o2:()=>t.obOn(true)};
 const run=()=>{(O[s]||S[k]||(()=>{}))();document.getAnimations().forEach(a=>{if(!a.animationName||a.animationName!=='hsg-spark')a.finish?.()})};
 document.fonts.ready.then(()=>setTimeout(run,30));
 /* glare: pause at t=0, seek with hpSeek(ms) */
 window.hpSeek=ms=>{document.getAnimations().forEach(a=>{if(a.animationName==='hsg-spark'||a.animationName==='hsg-sweep'){a.pause();a.currentTime=ms}})};
 document.fonts.ready.then(()=>setTimeout(()=>window.hpSeek(0),40));}
window.hpDump=()=>{const S=document.querySelector('.hsg-s'),SB=S.getBoundingClientRect(),k=SB.width/1072,out=[];
 const w=document.createTreeWalker(S,NodeFilter.SHOW_TEXT);let n;
 while(n=w.nextNode()){const t=n.nodeValue.replace(/\s+/g,' ').trim();if(!t)continue;const el=n.parentElement;const cs=getComputedStyle(el);if(cs.visibility==='hidden'||+cs.opacity===0)continue;
  const r=document.createRange();r.selectNodeContents(n);const rs=[...r.getClientRects()].filter(a=>a.width>0);if(!rs.length)continue;
  const x0=Math.min(...rs.map(a=>a.left)),x1=Math.max(...rs.map(a=>a.right)),y0=Math.min(...rs.map(a=>a.top)),y1=Math.max(...rs.map(a=>a.bottom));
  const cx=x0+Math.min(6,(x1-x0)/2),cy=(y0+y1)/2,top=document.elementFromPoint(cx,cy);if(cs.pointerEvents!=='none'&&(!top||!(el.contains(top)||top.contains(el)||top===el)))continue;
  const f=v=>+(v/k).toFixed(1);out.push([t.slice(0,44),f(x0-SB.left),f(y0-SB.top),f(x1-x0),f(y1-y0),cs.fontSize,cs.fontWeight,cs.lineHeight,cs.letterSpacing,cs.color].join('|'))}
 return out.join('\n')};
})();
