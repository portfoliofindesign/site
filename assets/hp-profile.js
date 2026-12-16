(()=>{
const root=document.querySelector('.hpp');
const Q=new URLSearchParams(location.search);
const RM=matchMedia('(prefers-reduced-motion: reduce)');
const DK=Q.get('theme')==='dark';if(DK)root.classList.add('dk');
const I='img/profile/hp/';
const IC={"line":"<path d=\"M24.388 11.6119C24.6484 11.8723 24.6484 12.2944 24.388 12.5548L18.5547 18.3881C18.2943 18.6484 17.8722 18.6484 17.6119 18.3881L13.9166 14.6928L8.5547 20.0548C8.29435 20.3151 7.87224 20.3151 7.61189 20.0548C7.35154 19.7944 7.35154 19.3723 7.61189 19.1119L13.4452 13.2786C13.7056 13.0183 14.1277 13.0183 14.388 13.2786L18.0833 16.9739L23.4452 11.6119C23.7056 11.3516 24.1277 11.3516 24.388 11.6119Z\" fill-rule=\"evenodd\"/>","area":"<path d=\"M24.3879 11.888C24.6483 11.6277 24.6483 11.2056 24.3879 10.9452C24.1276 10.6849 23.7055 10.6849 23.4451 10.9452L18.0832 16.3071L14.3879 12.6119C14.1276 12.3515 13.7054 12.3515 13.4451 12.6119L7.61177 18.4452C7.35142 18.7056 7.35142 19.1277 7.61177 19.388C7.87212 19.6484 8.29423 19.6484 8.55458 19.388L13.9165 14.0261L17.6118 17.7213C17.8721 17.9817 18.2942 17.9817 18.5546 17.7213L24.3879 11.888Z\"/><path d=\"M23.9165 14.3333C24.1467 14.3333 24.3332 14.1468 24.3332 13.9166C24.3332 13.6865 24.1467 13.5 23.9165 13.5C23.6864 13.5 23.4999 13.6865 23.4999 13.9166C23.4999 14.1468 23.6864 14.3333 23.9165 14.3333Z\"/><path d=\"M23.4999 14.75C23.4999 14.9801 23.3133 15.1666 23.0832 15.1666C22.8531 15.1666 22.6665 14.9801 22.6665 14.75C22.6665 14.5199 22.8531 14.3333 23.0832 14.3333C23.3133 14.3333 23.4999 14.5199 23.4999 14.75Z\"/><path d=\"M14.3332 15.5833C14.3332 15.8134 14.1467 16 13.9165 16C13.6864 16 13.4999 15.8134 13.4999 15.5833C13.4999 15.3532 13.6864 15.1666 13.9165 15.1666C14.1467 15.1666 14.3332 15.3532 14.3332 15.5833Z\"/><path d=\"M14.3332 17.25C14.3332 17.4801 14.1467 17.6666 13.9165 17.6666C13.6864 17.6666 13.4999 17.4801 13.4999 17.25C13.4999 17.0199 13.6864 16.8333 13.9165 16.8333C14.1467 16.8333 14.3332 17.0199 14.3332 17.25Z\"/><path d=\"M15.5832 17.6666C15.8133 17.6666 15.9999 17.4801 15.9999 17.25C15.9999 17.0199 15.8133 16.8333 15.5832 16.8333C15.3531 16.8333 15.1665 17.0199 15.1665 17.25C15.1665 17.4801 15.3531 17.6666 15.5832 17.6666Z\"/><path d=\"M15.1665 18.0833C15.1665 18.3134 14.98 18.5 14.7499 18.5C14.5198 18.5 14.3332 18.3134 14.3332 18.0833C14.3332 17.8532 14.5198 17.6666 14.7499 17.6666C14.98 17.6666 15.1665 17.8532 15.1665 18.0833Z\"/><path d=\"M21.4165 18.5C21.6467 18.5 21.8332 18.3134 21.8332 18.0833C21.8332 17.8532 21.6467 17.6666 21.4165 17.6666C21.1864 17.6666 20.9999 17.8532 20.9999 18.0833C20.9999 18.3134 21.1864 18.5 21.4165 18.5Z\"/><path d=\"M23.4999 16.4166C23.4999 16.6468 23.3133 16.8333 23.0832 16.8333C22.8531 16.8333 22.6665 16.6468 22.6665 16.4166C22.6665 16.1865 22.8531 16 23.0832 16C23.3133 16 23.4999 16.1865 23.4999 16.4166Z\"/><path d=\"M22.2499 17.6666C22.48 17.6666 22.6665 17.4801 22.6665 17.25C22.6665 17.0199 22.48 16.8333 22.2499 16.8333C22.0198 16.8333 21.8332 17.0199 21.8332 17.25C21.8332 17.4801 22.0198 17.6666 22.2499 17.6666Z\"/><path d=\"M15.9999 18.9166C15.9999 19.1468 15.8133 19.3333 15.5832 19.3333C15.3531 19.3333 15.1665 19.1468 15.1665 18.9166C15.1665 18.6865 15.3531 18.5 15.5832 18.5C15.8133 18.5 15.9999 18.6865 15.9999 18.9166Z\"/><path d=\"M16.4165 20.1666C16.6467 20.1666 16.8332 19.9801 16.8332 19.75C16.8332 19.5199 16.6467 19.3333 16.4165 19.3333C16.1864 19.3333 15.9999 19.5199 15.9999 19.75C15.9999 19.9801 16.1864 20.1666 16.4165 20.1666Z\"/><path d=\"M16.8332 21.4166C16.8332 21.6468 16.6467 21.8333 16.4165 21.8333C16.1864 21.8333 15.9999 21.6468 15.9999 21.4166C15.9999 21.1865 16.1864 21 16.4165 21C16.6467 21 16.8332 21.1865 16.8332 21.4166Z\"/><path d=\"M15.5832 21C15.8133 21 15.9999 20.8134 15.9999 20.5833C15.9999 20.3532 15.8133 20.1666 15.5832 20.1666C15.3531 20.1666 15.1665 20.3532 15.1665 20.5833C15.1665 20.8134 15.3531 21 15.5832 21Z\"/><path d=\"M22.6665 18.9166C22.6665 19.1468 22.48 19.3333 22.2499 19.3333C22.0198 19.3333 21.8332 19.1468 21.8332 18.9166C21.8332 18.6865 22.0198 18.5 22.2499 18.5C22.48 18.5 22.6665 18.6865 22.6665 18.9166Z\"/><path d=\"M23.9165 19.3333C24.1467 19.3333 24.3332 19.1468 24.3332 18.9166C24.3332 18.6865 24.1467 18.5 23.9165 18.5C23.6864 18.5 23.4999 18.6865 23.4999 18.9166C23.4999 19.1468 23.6864 19.3333 23.9165 19.3333Z\"/><path d=\"M20.9999 18.9166C20.9999 19.1468 20.8133 19.3333 20.5832 19.3333C20.3531 19.3333 20.1665 19.1468 20.1665 18.9166C20.1665 18.6865 20.3531 18.5 20.5832 18.5C20.8133 18.5 20.9999 18.6865 20.9999 18.9166Z\"/><path d=\"M18.9165 19.3333C19.1467 19.3333 19.3332 19.1468 19.3332 18.9166C19.3332 18.6865 19.1467 18.5 18.9165 18.5C18.6864 18.5 18.4999 18.6865 18.4999 18.9166C18.4999 19.1468 18.6864 19.3333 18.9165 19.3333Z\"/><path d=\"M16.8332 18.0833C16.8332 18.3134 16.6467 18.5 16.4165 18.5C16.1864 18.5 15.9999 18.3134 15.9999 18.0833C15.9999 17.8532 16.1864 17.6666 16.4165 17.6666C16.6467 17.6666 16.8332 17.8532 16.8332 18.0833Z\"/><path d=\"M23.0832 18.5C23.3133 18.5 23.4999 18.3134 23.4999 18.0833C23.4999 17.8532 23.3133 17.6666 23.0832 17.6666C22.8531 17.6666 22.6665 17.8532 22.6665 18.0833C22.6665 18.3134 22.8531 18.5 23.0832 18.5Z\"/><path d=\"M24.3332 15.5833C24.3332 15.8134 24.1467 16 23.9165 16C23.6864 16 23.4999 15.8134 23.4999 15.5833C23.4999 15.3532 23.6864 15.1666 23.9165 15.1666C24.1467 15.1666 24.3332 15.3532 24.3332 15.5833Z\"/><path d=\"M22.2499 16C22.48 16 22.6665 15.8134 22.6665 15.5833C22.6665 15.3532 22.48 15.1666 22.2499 15.1666C22.0198 15.1666 21.8332 15.3532 21.8332 15.5833C21.8332 15.8134 22.0198 16 22.2499 16Z\"/><path d=\"M24.3332 17.25C24.3332 17.4801 24.1467 17.6666 23.9165 17.6666C23.6864 17.6666 23.4999 17.4801 23.4999 17.25C23.4999 17.0199 23.6864 16.8333 23.9165 16.8333C24.1467 16.8333 24.3332 17.0199 24.3332 17.25Z\"/><path d=\"M17.2499 19.3333C17.48 19.3333 17.6665 19.1468 17.6665 18.9166C17.6665 18.6865 17.48 18.5 17.2499 18.5C17.0198 18.5 16.8332 18.6865 16.8332 18.9166C16.8332 19.1468 17.0198 19.3333 17.2499 19.3333Z\"/><path d=\"M18.4999 19.75C18.4999 19.9801 18.3133 20.1666 18.0832 20.1666C17.8531 20.1666 17.6665 19.9801 17.6665 19.75C17.6665 19.5199 17.8531 19.3333 18.0832 19.3333C18.3133 19.3333 18.4999 19.5199 18.4999 19.75Z\"/><path d=\"M18.0832 21.8333C18.3133 21.8333 18.4999 21.6468 18.4999 21.4166C18.4999 21.1865 18.3133 21 18.0832 21C17.8531 21 17.6665 21.1865 17.6665 21.4166C17.6665 21.6468 17.8531 21.8333 18.0832 21.8333Z\"/><path d=\"M17.6665 20.5833C17.6665 20.8134 17.48 21 17.2499 21C17.0198 21 16.8332 20.8134 16.8332 20.5833C16.8332 20.3532 17.0198 20.1666 17.2499 20.1666C17.48 20.1666 17.6665 20.3532 17.6665 20.5833Z\"/><path d=\"M14.7499 16.8333C14.98 16.8333 15.1665 16.6468 15.1665 16.4166C15.1665 16.1865 14.98 16 14.7499 16C14.5198 16 14.3332 16.1865 14.3332 16.4166C14.3332 16.6468 14.5198 16.8333 14.7499 16.8333Z\"/><path d=\"M13.4999 16.4166C13.4999 16.6468 13.3133 16.8333 13.0832 16.8333C12.8531 16.8333 12.6665 16.6468 12.6665 16.4166C12.6665 16.1865 12.8531 16 13.0832 16C13.3133 16 13.4999 16.1865 13.4999 16.4166Z\"/><path d=\"M13.0832 18.5C13.3133 18.5 13.4999 18.3134 13.4999 18.0833C13.4999 17.8532 13.3133 17.6666 13.0832 17.6666C12.8531 17.6666 12.6665 17.8532 12.6665 18.0833C12.6665 18.3134 12.8531 18.5 13.0832 18.5Z\"/><path d=\"M20.1665 18.0833C20.1665 18.3134 19.98 18.5 19.7499 18.5C19.5198 18.5 19.3332 18.3134 19.3332 18.0833C19.3332 17.8532 19.5198 17.6666 19.7499 17.6666C19.98 17.6666 20.1665 17.8532 20.1665 18.0833Z\"/><path d=\"M21.4165 16.8333C21.6467 16.8333 21.8332 16.6468 21.8332 16.4166C21.8332 16.1865 21.6467 16 21.4165 16C21.1864 16 20.9999 16.1865 20.9999 16.4166C20.9999 16.6468 21.1864 16.8333 21.4165 16.8333Z\"/><path d=\"M20.9999 17.25C20.9999 17.4801 20.8133 17.6666 20.5832 17.6666C20.3531 17.6666 20.1665 17.4801 20.1665 17.25C20.1665 17.0199 20.3531 16.8333 20.5832 16.8333C20.8133 16.8333 20.9999 17.0199 20.9999 17.25Z\"/><path d=\"M13.9165 19.3333C14.1467 19.3333 14.3332 19.1468 14.3332 18.9166C14.3332 18.6865 14.1467 18.5 13.9165 18.5C13.6864 18.5 13.4999 18.6865 13.4999 18.9166C13.4999 19.1468 13.6864 19.3333 13.9165 19.3333Z\"/><path d=\"M15.1665 19.75C15.1665 19.9801 14.98 20.1666 14.7499 20.1666C14.5198 20.1666 14.3332 19.9801 14.3332 19.75C14.3332 19.5199 14.5198 19.3333 14.7499 19.3333C14.98 19.3333 15.1665 19.5199 15.1665 19.75Z\"/><path d=\"M14.7499 21.8333C14.98 21.8333 15.1665 21.6468 15.1665 21.4166C15.1665 21.1865 14.98 21 14.7499 21C14.5198 21 14.3332 21.1865 14.3332 21.4166C14.3332 21.6468 14.5198 21.8333 14.7499 21.8333Z\"/><path d=\"M14.3332 20.5833C14.3332 20.8134 14.1467 21 13.9165 21C13.6864 21 13.4999 20.8134 13.4999 20.5833C13.4999 20.3532 13.6864 20.1666 13.9165 20.1666C14.1467 20.1666 14.3332 20.3532 14.3332 20.5833Z\"/><path d=\"M23.0832 20.1666C23.3133 20.1666 23.4999 19.9801 23.4999 19.75C23.4999 19.5199 23.3133 19.3333 23.0832 19.3333C22.8531 19.3333 22.6665 19.5199 22.6665 19.75C22.6665 19.9801 22.8531 20.1666 23.0832 20.1666Z\"/><path d=\"M23.4999 21.4166C23.4999 21.6468 23.3133 21.8333 23.0832 21.8333C22.8531 21.8333 22.6665 21.6468 22.6665 21.4166C22.6665 21.1865 22.8531 21 23.0832 21C23.3133 21 23.4999 21.1865 23.4999 21.4166Z\"/><path d=\"M22.2499 21C22.48 21 22.6665 20.8134 22.6665 20.5833C22.6665 20.3532 22.48 20.1666 22.2499 20.1666C22.0198 20.1666 21.8332 20.3532 21.8332 20.5833C21.8332 20.8134 22.0198 21 22.2499 21Z\"/><path d=\"M24.3332 20.5833C24.3332 20.8134 24.1467 21 23.9165 21C23.6864 21 23.4999 20.8134 23.4999 20.5833C23.4999 20.3532 23.6864 20.1666 23.9165 20.1666C24.1467 20.1666 24.3332 20.3532 24.3332 20.5833Z\"/><path d=\"M11.4165 18.5C11.6467 18.5 11.8332 18.3134 11.8332 18.0833C11.8332 17.8532 11.6467 17.6666 11.4165 17.6666C11.1864 17.6666 10.9999 17.8532 10.9999 18.0833C10.9999 18.3134 11.1864 18.5 11.4165 18.5Z\"/><path d=\"M12.6665 18.9166C12.6665 19.1468 12.48 19.3333 12.2499 19.3333C12.0198 19.3333 11.8332 19.1468 11.8332 18.9166C11.8332 18.6865 12.0198 18.5 12.2499 18.5C12.48 18.5 12.6665 18.6865 12.6665 18.9166Z\"/><path d=\"M13.0832 20.1666C13.3133 20.1666 13.4999 19.9801 13.4999 19.75C13.4999 19.5199 13.3133 19.3333 13.0832 19.3333C12.8531 19.3333 12.6665 19.5199 12.6665 19.75C12.6665 19.9801 12.8531 20.1666 13.0832 20.1666Z\"/><path d=\"M13.4999 21.4166C13.4999 21.6468 13.3133 21.8333 13.0832 21.8333C12.8531 21.8333 12.6665 21.6468 12.6665 21.4166C12.6665 21.1865 12.8531 21 13.0832 21C13.3133 21 13.4999 21.1865 13.4999 21.4166Z\"/><path d=\"M12.2499 21C12.48 21 12.6665 20.8134 12.6665 20.5833C12.6665 20.3532 12.48 20.1666 12.2499 20.1666C12.0198 20.1666 11.8332 20.3532 11.8332 20.5833C11.8332 20.8134 12.0198 21 12.2499 21Z\"/><path d=\"M21.8332 19.75C21.8332 19.9801 21.6467 20.1666 21.4165 20.1666C21.1864 20.1666 20.9999 19.9801 20.9999 19.75C20.9999 19.5199 21.1864 19.3333 21.4165 19.3333C21.6467 19.3333 21.8332 19.5199 21.8332 19.75Z\"/><path d=\"M21.4165 21.8333C21.6467 21.8333 21.8332 21.6468 21.8332 21.4166C21.8332 21.1865 21.6467 21 21.4165 21C21.1864 21 20.9999 21.1865 20.9999 21.4166C20.9999 21.6468 21.1864 21.8333 21.4165 21.8333Z\"/><path d=\"M20.9999 20.5833C20.9999 20.8134 20.8133 21 20.5832 21C20.3531 21 20.1665 20.8134 20.1665 20.5833C20.1665 20.3532 20.3531 20.1666 20.5832 20.1666C20.8133 20.1666 20.9999 20.3532 20.9999 20.5833Z\"/><path d=\"M9.74988 20.1666C9.98 20.1666 10.1665 19.9801 10.1665 19.75C10.1665 19.5199 9.98 19.3333 9.74988 19.3333C9.51976 19.3333 9.33321 19.5199 9.33321 19.75C9.33321 19.9801 9.51976 20.1666 9.74988 20.1666Z\"/><path d=\"M10.1665 21.4166C10.1665 21.6468 9.98 21.8333 9.74988 21.8333C9.51976 21.8333 9.33321 21.6468 9.33321 21.4166C9.33321 21.1865 9.51976 21 9.74988 21C9.98 21 10.1665 21.1865 10.1665 21.4166Z\"/><path d=\"M8.08321 21.8333C8.31333 21.8333 8.49988 21.6468 8.49988 21.4166C8.49988 21.1865 8.31333 21 8.08321 21C7.85309 21 7.66654 21.1865 7.66654 21.4166C7.66654 21.6468 7.85309 21.8333 8.08321 21.8333Z\"/><path d=\"M9.33321 20.5833C9.33321 20.8134 9.14666 21 8.91654 21C8.68643 21 8.49988 20.8134 8.49988 20.5833C8.49988 20.3532 8.68643 20.1666 8.91654 20.1666C9.14666 20.1666 9.33321 20.3532 9.33321 20.5833Z\"/><path d=\"M10.5832 19.3333C10.8133 19.3333 10.9999 19.1468 10.9999 18.9166C10.9999 18.6865 10.8133 18.5 10.5832 18.5C10.3531 18.5 10.1665 18.6865 10.1665 18.9166C10.1665 19.1468 10.3531 19.3333 10.5832 19.3333Z\"/><path d=\"M11.8332 19.75C11.8332 19.9801 11.6467 20.1666 11.4165 20.1666C11.1864 20.1666 10.9999 19.9801 10.9999 19.75C10.9999 19.5199 11.1864 19.3333 11.4165 19.3333C11.6467 19.3333 11.8332 19.5199 11.8332 19.75Z\"/><path d=\"M11.4165 21.8333C11.6467 21.8333 11.8332 21.6468 11.8332 21.4166C11.8332 21.1865 11.6467 21 11.4165 21C11.1864 21 10.9999 21.1865 10.9999 21.4166C10.9999 21.6468 11.1864 21.8333 11.4165 21.8333Z\"/><path d=\"M10.9999 20.5833C10.9999 20.8134 10.8133 21 10.5832 21C10.3531 21 10.1665 20.8134 10.1665 20.5833C10.1665 20.3532 10.3531 20.1666 10.5832 20.1666C10.8133 20.1666 10.9999 20.3532 10.9999 20.5833Z\"/><path d=\"M19.7499 20.1666C19.98 20.1666 20.1665 19.9801 20.1665 19.75C20.1665 19.5199 19.98 19.3333 19.7499 19.3333C19.5198 19.3333 19.3332 19.5199 19.3332 19.75C19.3332 19.9801 19.5198 20.1666 19.7499 20.1666Z\"/><path d=\"M20.1665 21.4166C20.1665 21.6468 19.98 21.8333 19.7499 21.8333C19.5198 21.8333 19.3332 21.6468 19.3332 21.4166C19.3332 21.1865 19.5198 21 19.7499 21C19.98 21 20.1665 21.1865 20.1665 21.4166Z\"/><path d=\"M18.9165 21C19.1467 21 19.3332 20.8134 19.3332 20.5833C19.3332 20.3532 19.1467 20.1666 18.9165 20.1666C18.6864 20.1666 18.4999 20.3532 18.4999 20.5833C18.4999 20.8134 18.6864 21 18.9165 21Z\"/><path d=\"M12.6665 17.25C12.6665 17.4801 12.48 17.6666 12.2499 17.6666C12.0198 17.6666 11.8332 17.4801 11.8332 17.25C11.8332 17.0199 12.0198 16.8333 12.2499 16.8333C12.48 16.8333 12.6665 17.0199 12.6665 17.25Z\"/>","candle":"<path d=\"M19.5001 8.33335C19.5001 7.96516 19.7986 7.66669 20.1668 7.66669C20.535 7.66669 20.8335 7.96516 20.8335 8.33335V10.1667H21.8335C22.5699 10.1667 23.1668 10.7636 23.1668 11.5V18.1667C23.1668 18.5218 23.0251 18.8623 22.7732 19.1126C22.5212 19.3629 22.1798 19.5023 21.8247 19.5L20.8335 19.4934V21.4167C20.8335 21.7849 20.535 22.0834 20.1668 22.0834C19.7986 22.0834 19.5001 21.7849 19.5001 21.4167V19.4846L18.4914 19.478C17.7584 19.4731 17.1668 18.8776 17.1668 18.1447V11.5C17.1668 10.7636 17.7638 10.1667 18.5002 10.1667H19.5001V8.33335ZM18.5002 11.5H21.8335V18.1667L18.5002 18.1447V11.5Z\" fill-rule=\"evenodd\"/><path d=\"M13.5002 12.6667C14.2365 12.6667 14.8335 13.2636 14.8335 14V20.6667C14.8335 21.0218 14.6918 21.3623 14.4399 21.6126C14.1879 21.8629 13.8465 22.0023 13.4914 22L12.5001 21.9934V23.6667C12.5001 24.0349 12.2016 24.3334 11.8335 24.3334C11.4653 24.3334 11.1668 24.0349 11.1668 23.6667V21.9846L10.158 21.978C9.4251 21.9731 8.8335 21.3776 8.8335 20.6447V14C8.8335 13.2636 9.43045 12.6667 10.1668 12.6667H11.1668V10.8334C11.1668 10.4652 11.4653 10.1667 11.8335 10.1667C12.2016 10.1667 12.5001 10.4652 12.5001 10.8334V12.6667H13.5002ZM10.1668 14H13.5002V20.6667L10.1668 20.6447V14Z\" fill-rule=\"evenodd\"/>","bar":"<path d=\"M16 8.66663C16.3682 8.66663 16.6667 8.9651 16.6667 9.33329V17.8333H20.1667C20.5349 17.8333 20.8334 18.1318 20.8334 18.5C20.8334 18.8681 20.5349 19.1666 20.1667 19.1666H16.6667V22.6666C16.6667 23.0348 16.3682 23.3333 16 23.3333C15.6319 23.3333 15.3334 23.0348 15.3334 22.6666V14.1666H11.8334C11.4652 14.1666 11.1667 13.8681 11.1667 13.5C11.1667 13.1318 11.4652 12.8333 11.8334 12.8333H15.3334V9.33329C15.3334 8.9651 15.6319 8.66663 16 8.66663Z\"/>","extMax":"<path d=\"M2.71713 7.71713C2.87334 7.56092 3.12661 7.56092 3.28282 7.71713L5.09998 9.53429V4.99998C5.09998 3.67449 6.17449 2.59998 7.49998 2.59998H9.0001C9.22101 2.59998 9.4001 2.77906 9.4001 2.99998C9.4001 3.22089 9.22101 3.39998 9.0001 3.39998H7.49998C6.61632 3.39998 5.89998 4.11632 5.89998 4.99998V9.53429L7.71713 7.71713C7.87334 7.56092 8.12661 7.56092 8.28282 7.71713C8.43903 7.87334 8.43903 8.12661 8.28282 8.28282L5.78282 10.7828C5.62661 10.939 5.37334 10.939 5.21713 10.7828L2.71713 8.28282C2.56092 8.12661 2.56092 7.87334 2.71713 7.71713Z\"/>","extMin":"<path d=\"M2.71713 6.28285C2.87334 6.43906 3.12661 6.43906 3.28282 6.28285L5.09998 4.46569V9.00001C5.09998 10.3255 6.17449 11.4 7.49998 11.4H9.0001C9.22101 11.4 9.4001 11.2209 9.4001 11C9.4001 10.7791 9.22101 10.6 9.0001 10.6H7.49998C6.61632 10.6 5.89998 9.88366 5.89998 9.00001V4.46569L7.71713 6.28285C7.87334 6.43906 8.12661 6.43906 8.28282 6.28285C8.43903 6.12664 8.43903 5.87337 8.28282 5.71716L5.78282 3.21716C5.62661 3.06095 5.37334 3.06095 5.21713 3.21716L2.71713 5.71716C2.56092 5.87337 2.56092 6.12664 2.71713 6.28285Z\"/>","ret":"<path d=\"M11.9685 8.90228C12.2987 8.60874 12.8044 8.63849 13.0979 8.96871L17.0979 13.4687C17.3673 13.7718 17.3673 14.2286 17.0979 14.5317L13.0979 19.0317C12.8044 19.3619 12.2987 19.3917 11.9685 19.0981C11.6382 18.8046 11.6085 18.2989 11.902 17.9687L15.4296 14.0002L11.902 10.0317C11.6085 9.70147 11.6382 9.19581 11.9685 8.90228Z\" fill-rule=\"evenodd\"/>","bArrow":"M0.554988 8.41432L2.34377 3.3035C2.5531 2.70542 2.65777 2.40638 2.79111 2.15064C3.38553 1.01062 4.4917 0.225821 5.76408 0.0413761C6.04951 0 6.36634 0 7 0V20C6.36634 20 6.04951 20 5.76408 19.9586C4.4917 19.7742 3.38553 18.9894 2.79111 17.8494C2.65777 17.5936 2.55311 17.2946 2.34378 16.6965L2.34377 16.6965L0.554989 11.5857C0.349281 10.9979 0.246428 10.7041 0.205606 10.4028C0.169389 10.1355 0.169389 9.86452 0.205606 9.59721C0.246428 9.29592 0.349281 9.00205 0.554988 8.41432Z","bCap":"M51 14V6C51 4.13623 51 3.20435 50.6955 2.46927C50.2895 1.48915 49.5108 0.710458 48.5307 0.304482C47.7956 0 46.8638 0 45 0V20C46.8638 20 47.7956 20 48.5307 19.6955C49.5108 19.2895 50.2895 18.5108 50.6955 17.5307C51 16.7956 51 15.8638 51 14Z"};

/* ---------- data ---------- */
const DAY=864e5,MIN=6e4;
const MON=['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'];
const U=(y,m,d,h=0,mi=0)=>Date.UTC(y,m-1,d,h,mi);         // all times are MSK wall-clock stored as UTC
const TODAY=U(2024,12,18),NOWSL=32/* now = Wed 18 Dec 2024, 18:00 */,LAST=4996.51,PREV=4984.31,OPEN=4984.31,HI=5001.20,LO=4902.40;   // same level as the case screens (header patched to the 4900–5000 axis)
function rng(seed){let s=seed>>>0;return()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
const gauss=r=>{let u=0;while(!u)u=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*r())};
const r2=v=>Math.round(v*100)/100;
/* bridge in log space from a to b in n steps */
function bridge(a,b,n,sig,r){const w=[0];for(let i=1;i<=n;i++)w.push(w[i-1]+gauss(r)*sig);const la=Math.log(a),lb=Math.log(b),out=[];
 for(let i=0;i<=n;i++)out.push(Math.exp(la+(lb-la)*i/n+w[i]-w[n]*i/n));return out}

/* trading days 24 Nov 2020 … 18 Dec 2024 */
const days=[];for(let t=U(2020,11,24);t<=TODAY;t+=DAY){const d=new Date(t),wd=d.getUTCDay(),md=d.getUTCMonth()*100+d.getUTCDate();if(wd&&wd<6&&md!==1&&md!==2)days.push(t)}
const NDAY=days.length;
const anchors=[[U(2020,11,24),3400],[U(2021,2,16),6600],[U(2021,6,15),6100],[U(2021,11,1),4800],[U(2022,2,24),1440],[U(2022,4,1),1730],[U(2022,12,30),2000],
 [U(2023,8,1),3490],[U(2023,12,29),3870],[U(2024,5,15),5410],[U(2024,9,2),4430],[U(2024,11,8),5290],[U(2024,11,22),4820],[U(2024,12,17),PREV]];
const rD=rng(1793),close=new Array(NDAY);
{let ai=0;for(let a=0;a<anchors.length-1;a++){const i0=days.findIndex(t=>t>=anchors[a][0]),i1=days.findIndex(t=>t>=anchors[a+1][0]);
 const p=bridge(anchors[a][1],anchors[a+1][1],i1-i0,.017,rD);for(let i=i0;i<=i1;i++)close[i]=p[i-i0];ai=i1}
 close[NDAY-1]=LAST}
const D=days.map((t,i)=>{const c=r2(close[i]),o=i?r2(close[i-1]*(1+gauss(rD)*.004)):3400;
 return{t,te:t+DAY,o,c,h:r2(Math.max(o,c)*(1+Math.abs(gauss(rD))*.007)),l:r2(Math.min(o,c)*(1-Math.abs(gauss(rD))*.007))}});
/* intraday: 15-minute candles 10:00–18:45 (35 per day) for the last 12 days; today follows the header (open, high, low, last) */
const SLOTS0=35,intra={};
function mkIntra(di){const d=D[di],r=rng(5000+di),SLOTS=di===NDAY-1?NOWSL:SLOTS0;let p;
 if(di===NDAY-1){const wp=[[0,OPEN],[6,LO],[11,4938.6],[16,4979.2],[21,4952.8],[26,HI],[32,LAST]];p=[];
  for(let s=0;s<wp.length-1;s++){const seg=bridge(wp[s][1],wp[s+1][1],wp[s+1][0]-wp[s][0],.0016,r);if(s)seg.shift();p.push(...seg)}
  p=p.map((v,i)=>wp.some(w=>w[0]===i)?v:Math.min(HI-.6,Math.max(LO+.6,v)))}
 else p=bridge(d.o,d.c,SLOTS,.0019,r);
 const out=[];for(let k=0;k<SLOTS;k++){const o=r2(p[k]),c=r2(p[k+1]);let h=r2(Math.max(o,c)+Math.abs(gauss(r))*Math.max(o,c)*.0007),l=r2(Math.min(o,c)-Math.abs(gauss(r))*Math.min(o,c)*.0007);
  if(di===NDAY-1){h=Math.min(h,HI);l=Math.max(l,LO)}
  const t=d.t+(600+15*k)*MIN;out.push({t,te:t+15*MIN,o,c,h,l})}
 if(di!==NDAY-1){out[0].o=d.o;out[SLOTS-1].c=d.c}
 d.h=Math.max(...out.map(x=>x.h));d.l=Math.min(...out.map(x=>x.l));d.o=out[0].o;d.c=out[SLOTS-1].c;return out}
for(let i=NDAY-12;i<NDAY;i++)intra[i]=mkIntra(i);
D[NDAY-1].h=HI;D[NDAY-1].l=LO;

function agg(list,key){const out=[];let cur=null,ck;for(const x of list){const k=key(x);if(!cur||k!==ck){cur={t:x.t,te:x.te,o:x.o,h:x.h,l:x.l,c:x.c};ck=k;out.push(cur)}
 else{cur.te=x.te;cur.h=Math.max(cur.h,x.h);cur.l=Math.min(cur.l,x.l);cur.c=x.c}}return out}
const dt=t=>new Date(t);
const wk=t=>Math.floor((t-U(2020,11,23))/(7*DAY));            // Monday-based week number
const P={};
function build(){
 const iD=(a,b)=>{const o=[];for(let i=a;i<=b;i++)o.push(...intra[i]);return o};
 P['1D']={iv:'15m',all:iD(NDAY-3,NDAY-1),from:D[NDAY-1].t};
 P['5D']={iv:'1h',all:agg(iD(NDAY-10,NDAY-1),x=>Math.floor(x.t/36e5)),from:D[NDAY-5].t};
 const daily=D.slice(NDAY-70);P['1M']={iv:'1d',all:daily,from:U(2024,11,18)};
 const g3=[];for(let i=NDAY-1;i>=NDAY-200;i-=3)g3.unshift(D.slice(Math.max(0,i-2),i+1));
 P['3M']={iv:'3d',all:g3.map(g=>agg(g,()=>0)[0]),from:U(2024,9,18)};
 const weekly=agg(D,x=>wk(x.t));
 P['6M']={iv:'1w',all:weekly.slice(-80),from:U(2024,6,18)};
 P['YTD']={iv:'1w',all:weekly.slice(-100),from:U(2024,1,1)};
 P['1Y']={iv:'1w',all:weekly.slice(-110),from:U(2023,12,18)};
 P['5Y']={iv:'1M',all:agg(D,x=>dt(x.t).getUTCFullYear()*12+dt(x.t).getUTCMonth()),from:U(2019,12,1)};
 P['ALL']={iv:'3M',all:agg(D,x=>dt(x.t).getUTCFullYear()*4+Math.floor(dt(x.t).getUTCMonth()/3)),from:0};
 for(const k in P){const p=P[k];p.vis=p.all.filter(x=>x.te>p.from).length;const keep=Math.min(p.all.length,p.vis*3);p.all=p.all.slice(-keep)}
}
build();
const PERS=['1D','5D','1M','3M','6M','YTD','1Y','5Y','ALL'];

/* ---------- formatting ---------- */
const fp=v=>v.toFixed(2).replace('.',',');
const p2=n=>String(n).padStart(2,'0');
const dm=t=>{const d=dt(t);return p2(d.getUTCDate())+' '+MON[d.getUTCMonth()]};
const hm=t=>{const d=dt(t);return p2(d.getUTCHours())+':'+p2(d.getUTCMinutes())};
const yr=t=>dt(t).getUTCFullYear();
function pointDate(x,iv){if(iv==='15m'||iv==='1h')return dm(x.t)+' '+hm(x.t);if(iv==='1M'||iv==='3M')return MON[dt(x.t).getUTCMonth()]+' '+yr(x.t);return dm(x.t)+' '+yr(x.t)}
function spanDate(x,iv){const e=x.te-1;
 if(iv==='15m'||iv==='1h')return dm(x.t)+' '+hm(x.t)+'-'+hm(x.te);
 if(iv==='1d')return dm(x.t)+' '+yr(x.t);
 if(iv==='1M')return MON[dt(x.t).getUTCMonth()]+' '+yr(x.t);
 if(iv==='3M')return MON[dt(x.t).getUTCMonth()]+' – '+MON[dt(e).getUTCMonth()]+' '+yr(e);
 return dm(x.t)+' – '+dm(x.te-DAY)}

/* ---------- DOM ---------- */
const svg=(vb,inner,cls='')=>`<svg viewBox="${vb}" aria-hidden="true"${cls?` class="${cls}"`:''}>${inner}</svg>`;
const TABS=['Обзор','График','Стакан','Торги','Прогнозы','История','Инфо','Дивиденды','Эмитент','Опционы','О выпуске','Новости'];
const TABW=[81,89,88,78,110,99,74,123,99,105,114,99],PERW=[41,43,43,46,46,53,40,42,50];   // hug widths from Figma
const TYPES=['line','area','candle','bar'],TNAME={line:'Линия',area:'Область',candle:'Свечи',bar:'Бары'};
const coarse=matchMedia('(pointer: coarse)').matches;
root.innerHTML=`<div class="stage">
 <img class="hdr" src="${I}${DK?'header-dark':'header'}.webp" alt="" draggable="false">
 <div class="qp tn" role="img" aria-label="Озон RUB: ${fp(LAST)} ₽, +12,20 ₽ (0,34%) за день; открытие ${fp(OPEN)}, максимум ${fp(HI)}, минимум ${fp(LO)}"><b>${fp(LAST)}</b><b>₽</b></div>
 <div class="ohl tn" aria-hidden="true"><span>${fp(OPEN)}</span><span>${fp(HI)}</span><span>${fp(LO)}</span></div>
 <div class="tabs" role="tablist" aria-label="Разделы профиля">${TABS.map((t,i)=>`<div class="tab${i?'':' on'}" role="tab" aria-selected="${!i}" style="width:${TABW[i]}px">${t}</div>`).join('')}</div>
 <div class="chart" data-chart>
  <canvas aria-hidden="true"></canvas>
  <div class="pb tn" data-pb></div>
  <div class="tl tn" data-tl></div>
  <div class="ext mx tn" data-emax>${svg('0 0 12 14',IC.extMax)}<b></b></div>
  <div class="ext mn tn" data-emin>${svg('0 0 12 14',IC.extMin)}<b></b></div>
  <div class="badge tn" data-badge><svg data-bs></svg><b></b></div>
  <div class="hit" data-hit tabindex="0" role="img" aria-roledescription="график" aria-label=""></div>
  <button class="type" type="button" data-type aria-label="">${svg('0 0 32 32','')}</button>
  <button class="ret" type="button" data-ret aria-label="Вернуться к текущему времени">${svg('0 0 28 28',IC.ret)}</button>
  <div class="tip one tn" data-t1><span class="p"></span><span class="d"></span></div>
  <div class="tip oh tn" data-t2><div class="top"><div class="chg"></div><span class="d"></span></div><div class="rows"></div></div>
  <div class="tip rg tn" data-t3><div class="c l"><span class="p"></span><span class="d"></span></div><div class="m"><div class="chg"></div><div class="pc"></div></div><div class="c r"><span class="p"></span><span class="d"></span></div></div>
  <div class="ld" role="status" aria-label="Загрузка графика"></div>
 </div>
 <div class="per" role="radiogroup" aria-label="Период графика">${PERS.map((p,i)=>`<button type="button" role="radio" data-per="${p}" style="width:${PERW[i]}px">${p}</button>`).join('')}</div>
 <div class="note" aria-hidden="true">Добавить заметку</div>
 <div class="hint" role="note">${coarse?'<b>Удерживайте палец</b> на графике — цена в точке<br><b>Двумя пальцами</b> — изменение за участок':'<b>Зажмите</b> график — цена в точке · <b>тяните</b> — история<br><b>Shift + тяните</b> — изменение цены за участок'}</div>
 <div class="trade"><button class="buy" type="button" tabindex="-1">Купить</button><button class="sell" type="button" tabindex="-1">Продать</button><div class="sl"><i></i><i></i></div></div>
 <div class="home"></div>
 <div class="sr" aria-live="polite" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)"></div>
</div>`;
const S=root.querySelector('.stage'),$=s=>S.querySelector(s);
const E={chart:$('[data-chart]'),cv:$('canvas'),pb:$('[data-pb]'),tl:$('[data-tl]'),emax:$('[data-emax]'),emin:$('[data-emin]'),badge:$('[data-badge]'),bs:$('[data-bs]'),
 hit:$('[data-hit]'),type:$('[data-type]'),ret:$('[data-ret]'),t1:$('[data-t1]'),t2:$('[data-t2]'),t3:$('[data-t3]'),per:$('.per'),hint:$('.hint'),sr:$('.sr')};
const ctx=E.cv.getContext('2d');

/* ---------- geometry ---------- */
const PW=321,CH=253,PT=70,PB=46,XR=307,XL=6;  // plot width, chart height, fit paddings (extreme labels keep 24 px to the bottom edge and clear the type button), last/first point x
const st={per:'1M',type:'line',off:0,mode:null,hi:-1,ra:null,loading:false,k:1};
let V=null;                                       // current view: {S,N,n,step,x(i),y(v),lo,hi}
const css=n=>getComputedStyle(root).getPropertyValue(n).trim();
let COL={};
function colors(){COL={bg:css('--bg'),t1:css('--t1'),n:css('--n'),up:css('--up'),dn:css('--dn'),cup:css('--cup'),cdn:css('--cdn')}}

function fit(){const w=root.clientWidth,h=root.clientHeight;if(!w||!h)return;const k=Math.min(w/375,h/740),H=h/k;st.k=k;
 root.style.setProperty('--k',k);root.style.setProperty('--h',H+'px');root.style.setProperty('--x',Math.max(0,(w-375*k)/2)+'px');
 const s=k*(window.devicePixelRatio||1);E.cv.width=Math.round(375*s);E.cv.height=Math.round(CH*s);draw()}

function view(){const p=P[st.per],Sx=p.all,N=Sx.length,n=Math.min(p.vis,N);
 const step=n>1?(XR-XL)/(n-1):12;st.off=Math.max(0,Math.min(N-n,st.off));
 const x=i=>XR-(N-1-st.off-i)*step;
 const i0=Math.max(0,Math.floor(N-1-st.off-(XR+step)/step)),i1=Math.min(N-1,Math.ceil(N-1-st.off+(PW-XR+step)/step));
 const candle=st.type==='candle'||st.type==='bar';
 let lo=Infinity,hi=-Infinity,imx=-1,imn=-1;
 for(let i=i0;i<=i1;i++){const xi=x(i);if(xi<0||xi>PW)continue;const a=candle?Sx[i].h:Sx[i].c,b=candle?Sx[i].l:Sx[i].c;
  if(a>hi){hi=a;imx=i}if(b<lo){lo=b;imn=i}}
 if(hi-lo<1e-6){hi+=1;lo-=1}
 const y=v=>PT+(hi-v)/(hi-lo)*(CH-PT-PB);
 return V={p,S:Sx,N,n,step,x,y,i0,i1,lo,hi,imx,imn,candle}}

/* nice price step: ≥ 48 px apart */
function priceTicks(){const per=(V.hi-V.lo)/(CH-PT-PB);let raw=per*48,e=Math.pow(10,Math.floor(Math.log10(raw))),st2;
 for(const m of [1,2,2.5,5,10])if(m*e>=raw){st2=m*e;break}
 const top=V.hi+PT*per,bot=V.lo-PB*per,out=[];
 for(let v=Math.ceil(bot/st2)*st2;v<=top;v+=st2)out.push(v);return out}

/* time ticks by calendar boundaries, interpolated to x */
function timeTicks(){const p=V.p,iv=p.iv,Sx=V.S,out=[],t0=Sx[Math.max(0,V.i0)].t,t1=Sx[V.i1].te;
 const add=(t,lab)=>{if(t<t0||t>t1)return;let i=Sx.findIndex(c=>c.te>t);if(i<0)return;const c=Sx[i];const f=Math.max(0,Math.min(1,(t-c.t)/(c.te-c.t)));
  out.push([V.x(i)+f*V.step,lab])};
 const d0=dt(t0);
 if(iv==='15m'){for(const d of new Set(Sx.map(c=>c.t-c.t%DAY)))for(let h=10;h<=18;h+=2)add(d+h*36e5,h===10?(dt(d).getUTCDate()+' '+MON[dt(d).getUTCMonth()]):p2(h)+':00')}
 else if(iv==='1h'){for(const d of new Set(Sx.map(c=>c.t-c.t%DAY)))add(d+10*36e5,dt(d).getUTCDate()+' '+MON[dt(d).getUTCMonth()])}
 else if(iv==='1d'){for(const c of Sx)if(dt(c.t).getUTCDay()===1)add(c.t,dt(c.t).getUTCDate()+' '+MON[dt(c.t).getUTCMonth()])}
 else if(iv==='3d'||iv==='1w'){for(let y=d0.getUTCFullYear(),m=d0.getUTCMonth();U(y,m+1,1)<=t1;m++){if(m>11){m=0;y++}const t=U(y,m+1,1);add(t,m?'1 '+MON[m]:String(y))}}
 else{for(let y=d0.getUTCFullYear();y<=2027;y++)add(U(y,1,1),String(y))}
 out.sort((a,b)=>b[0]-a[0]);const keep=[];for(const o of out){if(o[0]<12||o[0]>PW-12)continue;if(!keep.length||keep[keep.length-1][0]-o[0]>=44)keep.push(o)}return keep}

/* ---------- draw ---------- */
function draw(){if(!COL.bg)colors();const v=view(),s=E.cv.width/375;
 ctx.setTransform(s,0,0,s,0,0);ctx.clearRect(0,0,375,CH);
 const nn=COL.n;
 // grid
 const pt=priceTicks(),tt=timeTicks();
 ctx.lineWidth=.5;ctx.strokeStyle=`rgba(${nn},.16)`;ctx.beginPath();
 for(const p of pt){const y=v.y(p);if(y<0||y>CH)continue;ctx.moveTo(0,y);ctx.lineTo(PW,y)}
 for(const [x] of tt){ctx.moveTo(x,0);ctx.lineTo(x,CH)}ctx.stroke();
 const vl0=i=>{ctx.fillStyle=COL.t1;ctx.fillRect(Math.round(v.x(i)-.5),0,1,CH)};
 if(v.candle){if(st.mode==='hold'&&st.hi>=0)vl0(st.hi);if(st.mode==='range'&&st.ra){vl0(st.ra[0]);vl0(st.ra[1])}}
 // series (clipped to plot)
 ctx.save();ctx.beginPath();ctx.rect(0,0,PW,CH);ctx.clip();
 const rg=st.mode==='range'&&st.ra?st.ra:null,up=rg?v.S[rg[1]].c>=v.S[rg[0]].c:true;
 if(!v.candle){
  const path=(a,b)=>{ctx.beginPath();for(let i=a;i<=b;i++){const X=v.x(i),Y=v.y(v.S[i].c);i===a?ctx.moveTo(X,Y):ctx.lineTo(X,Y)}};
  const shade=(a,b,c)=>{path(a,b);ctx.lineTo(v.x(b),CH);ctx.lineTo(v.x(a),CH);ctx.closePath();ctx.fillStyle=c;ctx.fill()};
  if(st.type==='area')shade(v.i0,v.i1,`rgba(${nn},.24)`);
  if(rg){if(st.type==='area'){ctx.save();ctx.beginPath();ctx.rect(v.x(rg[0]),0,v.x(rg[1])-v.x(rg[0]),CH);ctx.clip();ctx.fillStyle=COL.bg;ctx.fillRect(0,0,PW,CH);ctx.restore()}
   shade(rg[0],rg[1],up?(DK?'rgba(30,169,119,.08)':'rgba(62,179,139,.08)'):(DK?'rgba(232,65,68,.08)':'rgba(252,122,124,.08)'))}
  ctx.lineWidth=2;ctx.lineJoin='round';ctx.lineCap='round';ctx.strokeStyle=COL.t1;path(v.i0,v.i1);ctx.stroke();
  if(rg){ctx.strokeStyle=up?COL.up:COL.dn;path(rg[0],rg[1]);ctx.stroke()}
 }else{
  if(rg){ctx.fillStyle=up?(DK?'rgba(30,169,119,.08)':'rgba(62,179,139,.08)'):(DK?'rgba(232,65,68,.08)':'rgba(252,122,124,.08)');ctx.fillRect(v.x(rg[0]),0,v.x(rg[1])-v.x(rg[0]),CH)}
  const bw=Math.max(1,Math.round(v.step*.66)),sn=x=>Math.round(x)+.5;
  for(let i=v.i0;i<=v.i1;i++){const c=v.S[i],X=v.x(i),u=c.c>=c.o,col=u?COL.cup:COL.cdn,yh=v.y(c.h),yl=v.y(c.l),yo=v.y(c.o),yc=v.y(c.c);
   ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=1;
   if(st.type==='candle'){const xb=Math.round(X-bw/2),yt=Math.min(yo,yc),hb=Math.max(1,Math.abs(yo-yc));
    ctx.beginPath();ctx.moveTo(sn(X-.5),yh);ctx.lineTo(sn(X-.5),yl);ctx.stroke();ctx.fillRect(xb,yt,bw,hb);
    if(st.mode==='hold'&&i===st.hi){ctx.strokeStyle=COL.t1;ctx.strokeRect(xb-.5,yt-.5,bw+1,hb+1);ctx.beginPath();ctx.moveTo(sn(X-.5),yh);ctx.lineTo(sn(X-.5),yt-.5);ctx.moveTo(sn(X-.5),yt+hb+.5);ctx.lineTo(sn(X-.5),yl);ctx.stroke()}}
   else{const tk=Math.max(2,Math.round(v.step*.33));ctx.lineWidth=st.mode==='hold'&&i===st.hi?2:1;
    ctx.beginPath();ctx.moveTo(sn(X-.5),yh);ctx.lineTo(sn(X-.5),yl);ctx.moveTo(X-tk,Math.round(yo)+.5);ctx.lineTo(X,Math.round(yo)+.5);ctx.moveTo(X,Math.round(yc)+.5);ctx.lineTo(X+tk,Math.round(yc)+.5);ctx.stroke()}}
 }
 ctx.restore();
 // price line (dotted 1/2, 0.5 px) + last dot
 const last=v.S[v.N-1],lu=last.c>=last.o,pc=v.candle?(lu?COL.cup:COL.cdn):COL.t1,yl=v.y(LAST);
 if(yl>=0&&yl<=CH){ctx.save();ctx.setLineDash([1,2]);ctx.lineWidth=.5;ctx.strokeStyle=pc;ctx.beginPath();ctx.moveTo(0,yl);ctx.lineTo(322,yl);ctx.stroke();ctx.restore()}
 if(!v.candle){const X=v.x(v.N-1);if(X<=PW){ctx.fillStyle=COL.t1;ctx.beginPath();ctx.arc(X,yl,3,0,7);ctx.fill()}}
 // price bar background over the grid + its divider
 ctx.fillStyle=COL.bg;ctx.fillRect(PW,0,54,CH);
 ctx.fillStyle=`rgba(${nn},.32)`;ctx.fillRect(PW,0,.5,CH);ctx.fillRect(0,CH-.5,375,.5);
 // crosshair(s)
 const vline=i=>{const X=Math.round(v.x(i))+.5;ctx.fillStyle=COL.t1;ctx.fillRect(X-.5,0,1,CH);
  if(!v.candle){const Y=v.y(v.S[i].c);ctx.beginPath();ctx.arc(X,Y,4,0,7);ctx.fillStyle=COL.bg;ctx.fill();ctx.beginPath();ctx.arc(X,Y,3,0,7);ctx.fillStyle=COL.t1;ctx.fill()}};
 if(!v.candle){if(st.mode==='hold'&&st.hi>=0)vline(st.hi);if(rg){vline(rg[0]);vline(rg[1])}}
 // DOM labels
 E.pb.innerHTML=pt.map(p=>{const y=v.y(p);return y<6||y>CH-6||Math.abs(y-yl)<13?'':`<span style="top:${y.toFixed(1)}px">${fp(p)}</span>`}).join('');
 E.tl.innerHTML=tt.map(([x,l])=>`<span style="left:${x.toFixed(1)}px">${l}</span>`).join('');
 // badge
 const by=Math.max(10,Math.min(CH-10,yl));E.badge.style.top=by+'px';const bt=E.badge.querySelector('b');bt.textContent=fp(LAST);
 const bw=bt.offsetWidth-13,bc=v.candle?pc:COL.t1;E.badge.style.setProperty('--bdt',v.candle?'#FFFFFF':(DK?'#1A1A1F':'#EBEBF2'));
 E.bs.setAttribute('viewBox',`0 0 ${51+bw-38} 20`);E.bs.setAttribute('width',51+bw-38);
 E.bs.innerHTML=`<path d="${IC.bArrow}" fill="${bc}"/><rect x="6.5" width="${bw+1}" height="20" fill="${bc}"/><path d="${IC.bCap}" fill="${bc}" transform="translate(${bw-38} 0)"/>`;
 // extremes
 E.ret.classList.toggle('on',st.off>.5);
 placeExt(E.emax,v.imx,true);placeExt(E.emin,v.imn,false);
 // controls
 E.type.querySelector('svg').innerHTML=IC[st.type];E.type.setAttribute('aria-label','Тип графика: '+TNAME[st.type]+'. Сменить');
 E.hit.setAttribute('aria-label',`Озон, ${st.per}: от ${fp(v.lo)} до ${fp(v.hi)} ₽, последняя цена ${fp(LAST)} ₽. Стрелки ← → — цена в точке`);
 tips()}

function placeExt(el,i,top){if(i<0){el.style.display='none';return}el.style.display='';const v=V,c=v.S[i],val=top?(v.candle?c.h:c.c):(v.candle?c.l:c.c);
 el.querySelector('b').textContent=fp(val);const X=v.x(i),Y=v.y(val),w=el.offsetWidth;
 const ty=top?Y-20:Y+6,rv=st.off>.5;                            // keep clear of the price bar and of the ReturnButton (285,217 28×28)
 const flip=X-4+w>PW-2||(rv&&!top&&X-4+w>281&&ty+14>213&&X+4-w>=0);el.classList.toggle('fl',flip);
 el.style.left=(flip?X+4-w:Math.max(0,X-4))+'px';el.style.top=(top?Y-6-14:Y+6)+'px'}

/* ---------- plates ---------- */
const chgHTML=(d,base)=>{const s=d>=0?'+':'−';return{a:`${s}&thinsp;${fp(Math.abs(d))}&thinsp;₽`,p:`(${fp(Math.abs(d/base*100))}%)`}};
function tips(){const v=V;[E.t1,E.t2,E.t3].forEach(t=>t.classList.remove('on'));E.chart.classList.toggle('hold',!!st.mode);
 if(st.mode==='hold'&&st.hi>=0){const c=v.S[st.hi],X=v.x(st.hi);let el;
  if(!v.candle){el=E.t1;el.querySelector('.p').innerHTML=fp(c.c)+'&thinsp;₽';el.querySelector('.d').textContent=pointDate(c,v.p.iv)}
  else{el=E.t2;const d=c.c-c.o,h=chgHTML(d,c.o);el.style.setProperty('--c',d>=0?COL.up:COL.dn);
   el.querySelector('.chg').innerHTML=`${h.a} <i>(</i>${h.p.slice(1,-1)}<i>)</i>`;el.querySelector('.d').textContent=spanDate(c,v.p.iv);
   el.querySelector('.rows').innerHTML=[['Откр.',c.o],['Закр.',c.c],['Макс.',c.h],['Мин.',c.l]].map(([a,b])=>`<div class="row"><i>${a}</i><span class="p">${fp(b)}&thinsp;₽</span></div>`).join('')}
  el.classList.add('on');const w=el.offsetWidth;let L=X+8;if(L+w>PW-10)L=X-8-w;el.style.left=Math.max(0,L)+'px';
  E.sr.textContent=(v.candle?spanDate(c,v.p.iv):pointDate(c,v.p.iv))+': '+fp(c.c)+' ₽'}
 if(st.mode==='range'&&st.ra){const [a,b]=st.ra,A=v.S[a],B=v.S[b],el=E.t3,d=B.c-A.c,h=chgHTML(d,A.c);
  el.style.setProperty('--c',d>=0?COL.up:COL.dn);
  const cl=el.querySelector('.l'),cr=el.querySelector('.r'),m=el.querySelector('.m');
  cl.querySelector('.p').innerHTML=fp(A.c)+'&thinsp;₽';cl.querySelector('.d').textContent=pointDate(A,v.p.iv);
  cr.querySelector('.p').innerHTML=fp(B.c)+'&thinsp;₽';cr.querySelector('.d').textContent=pointDate(B,v.p.iv);
  m.querySelector('.chg').innerHTML=h.a;m.querySelector('.pc').textContent=h.p;
  el.classList.add('on');el.style.width='auto';m.style.flex='0 0 auto';
  const Lw=cl.offsetWidth,Rw=cr.offsetWidth,Cw=m.offsetWidth,xa=v.x(a),xb=v.x(b);
  let left=xa-Lw/2,right=xb+Rw/2;const min=Lw+Cw+Rw;
  if(right-left<min){const c=(xa+xb)/2;left=c-min/2;right=c+min/2}
  if(left<0){right-=left;left=0}if(right>PW){left-=right-PW;right=PW}if(left<0)left=0;
  el.style.left=left+'px';el.style.width=(right-left)+'px';m.style.flex='';
  E.sr.textContent=`${pointDate(A,v.p.iv)} → ${pointDate(B,v.p.iv)}: ${d>=0?'+':'−'}${fp(Math.abs(d))} ₽ ${h.p}`}}

/* ---------- actions ---------- */
let loadT=0;
function setPeriod(p,instant){if(!P[p])return;st.per=p;st.off=0;st.mode=null;st.hi=-1;st.ra=null;
 E.per.querySelectorAll('button').forEach(b=>{const on=b.dataset.per===p;b.classList.toggle('on',on);b.setAttribute('aria-checked',on)});
 const b=E.per.querySelector(`[data-per="${p}"]`),pr=E.per.getBoundingClientRect(),br=b.getBoundingClientRect();
 if(br.left<pr.left||br.right>pr.right)E.per.scrollLeft+= (br.left<pr.left?br.left-pr.left-8:br.right-pr.right+8)/st.k;
 clearTimeout(loadT);
 if(instant){st.loading=false;E.chart.classList.remove('loading');draw();return}
 st.loading=true;E.chart.classList.add('loading');draw();loadT=setTimeout(()=>{st.loading=false;E.chart.classList.remove('loading');draw()},RM.matches?150:420)}
function setType(t){st.type=t||TYPES[(TYPES.indexOf(st.type)+1)%TYPES.length];draw();E.sr.textContent='Тип графика: '+TNAME[st.type]}
let anim=0;
function goNow(){cancelAnimationFrame(anim);const o0=st.off;if(RM.matches||o0<1){st.off=0;draw();return}const t0=performance.now(),D0=Math.min(420,180+o0*6);
 const f=t=>{const k=Math.min(1,(t-t0)/D0),e=1-Math.pow(1-k,3);st.off=o0*(1-e);draw();if(k<1)anim=requestAnimationFrame(f)};anim=requestAnimationFrame(f)}
function nearest(x){const v=V;let best=-1,bd=1e9;for(let i=v.i0;i<=v.i1;i++){const xi=v.x(i);if(xi<-1||xi>PW+1)continue;const d=Math.abs(xi-x);if(d<bd){bd=d;best=i}}return best}
function hold(x){st.mode='hold';st.hi=nearest(x);draw()}
function range(x1,x2){let a=nearest(Math.min(x1,x2)),b=nearest(Math.max(x1,x2));if(a===b){if(b<V.i1&&V.x(b+1)<=PW)b++;else if(a>V.i0)a--}st.mode='range';st.ra=[a,b];draw()}
function release(){st.mode=null;st.hi=-1;st.ra=null;draw()}
function hintOff(){E.hint.classList.remove('on')}

/* ---------- pointer ---------- */
const ptrs=new Map();let holdT=0,pan=null,shiftA=null;
const lx=e=>{const r=E.hit.getBoundingClientRect();return(e.clientX-r.left)/st.k};
E.hit.addEventListener('pointerdown',e=>{if(st.loading||e.button>0)return;hintOff();E.hit.setPointerCapture(e.pointerId);
 const x=lx(e);ptrs.set(e.pointerId,{x,x0:x,y0:e.clientY});cancelAnimationFrame(anim);
 if(ptrs.size>=2){clearTimeout(holdT);pan=null;const xs=[...ptrs.values()].map(p=>p.x);range(xs[0],xs[1]);return}
 if(e.shiftKey&&e.pointerType!=='touch'){shiftA=x;range(x,x);return}
 pan={x0:x,off0:st.off,on:false};
 holdT=setTimeout(()=>{if(pan&&!pan.on&&ptrs.has(e.pointerId)){pan=null;hold(ptrs.get(e.pointerId).x)}},e.pointerType==='touch'?50:160)});
E.hit.addEventListener('pointermove',e=>{const p=ptrs.get(e.pointerId);if(!p)return;p.x=lx(e);
 if(st.mode==='range'){if(ptrs.size>=2){const xs=[...ptrs.values()].map(q=>q.x);range(xs[0],xs[1])}else if(shiftA!=null)range(shiftA,p.x);return}
 if(st.mode==='hold'){const i=nearest(p.x);if(i!==st.hi){st.hi=i;draw()}return}
 if(pan){if(!pan.on&&Math.abs(p.x-pan.x0)>4){pan.on=true;clearTimeout(holdT)}
  if(pan.on){st.off=pan.off0+(p.x-pan.x0)/V.step;draw()}}});
const up=e=>{if(!ptrs.has(e.pointerId))return;ptrs.delete(e.pointerId);clearTimeout(holdT);
 if(!ptrs.size){pan=null;shiftA=null;if(st.mode)release()}
 else if(st.mode==='range'&&shiftA==null){release()}};
E.hit.addEventListener('pointerup',up);E.hit.addEventListener('pointercancel',up);E.hit.addEventListener('lostpointercapture',up);
E.hit.addEventListener('touchmove',e=>{if(st.mode||(pan&&pan.on))e.preventDefault()},{passive:false});
E.hit.addEventListener('contextmenu',e=>e.preventDefault());
E.hit.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)&&!st.loading){e.preventDefault();cancelAnimationFrame(anim);st.off-=e.deltaX/V.step;draw()}},{passive:false});
/* keyboard: ←/→ walk the points (PriceOnTap), Shift+←/→ stretch a range, Esc clears */
E.hit.addEventListener('keydown',e=>{const v=V;if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;e.preventDefault();hintOff();
 const d=e.key==='ArrowLeft'?-1:1,lastVis=nearest(PW),firstVis=nearest(0);
 if(e.shiftKey){let [a,b]=st.mode==='range'?st.ra:[st.hi>=0?st.hi:lastVis,st.hi>=0?st.hi:lastVis];b=Math.max(firstVis,Math.min(lastVis,b+d));if(b===a)b=Math.max(firstVis,Math.min(lastVis,b+d));
  st.mode='range';st.ra=[Math.min(a,b),Math.max(a,b)];if(b<a)st.ra=[b,a];draw();return}
 const i=st.mode==='hold'?st.hi+d:(d<0?lastVis:firstVis);
 if(V.x(i)<0&&i>=0){st.off+=1}else if(V.x(i)>PW&&st.off>0){st.off-=1}
 st.mode='hold';st.hi=Math.max(0,Math.min(v.N-1,i));draw()});
E.hit.addEventListener('blur',()=>{if(st.mode&&!ptrs.size)release()});

E.type.addEventListener('click',()=>{hintOff();setType()});
E.ret.addEventListener('click',goNow);
E.per.addEventListener('click',e=>{const b=e.target.closest('[data-per]');if(b&&b.dataset.per!==st.per){hintOff();setPeriod(b.dataset.per)}});
E.per.addEventListener('keydown',e=>{if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;e.preventDefault();const i=PERS.indexOf(st.per)+(e.key==='ArrowLeft'?-1:1);
 if(i>=0&&i<PERS.length){setPeriod(PERS[i]);E.per.querySelector(`[data-per="${PERS[i]}"]`).focus()}});
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(st.mode){release();return}if(st.off>.5&&document.activeElement===E.hit){goNow();return}if(parent!==window)parent.postMessage('hp-esc','*')});

/* ---------- init ---------- */
E.per.querySelectorAll('button').forEach(b=>b.tabIndex=-1);
const syncTab=()=>E.per.querySelectorAll('button').forEach(b=>b.tabIndex=b.dataset.per===st.per?0:-1);
colors();fit();new ResizeObserver(fit).observe(root);
setPeriod('1M',true);syncTab();E.per.addEventListener('click',syncTab);E.per.addEventListener('keydown',()=>setTimeout(syncTab));
if(Q.get('onb')==='1')setTimeout(()=>E.hint.classList.add('on'),600);
if(window.matchMedia)matchMedia('(resolution: 2dppx)').addEventListener?.('change',fit);
document.fonts&&document.fonts.ready.then(draw);

/* test API */
root._t={st,P,D,get V(){return V},setPeriod,setType,hold,range,release,goNow,draw,
 pan:o=>{st.off=o;draw()},x:i=>V.x(i),hint:()=>E.hint.classList.add('on'),
 loading:on=>{clearTimeout(loadT);st.loading=!!on;E.chart.classList.toggle('loading',!!on)}};
})();
