/** @type {import('tailwindcss').Config} */

module.exports = {
  content: ["./src/**/*.{html,js,jsx}"],
  theme: {
    extend: {
      colors: {
        info: '#feffe3',
        maroon: '#800000',
        menubar: '#F0F0F0',
        btnAdd: '#02c41c',
        btnUpdate: '#ffb854',
        btnDelete: '#ff0d00',
        btnReOpen: '#02c41c',
        btnConfirm: '#ffb854',
        btnApproved: '#bc9cdf',
        btnOpened: '#5ef7f4',
        btnCancel: '#808080',
        btnCompleted: '#0b92e4',
        statusCompleted: '#14b8a6',
        statusProcessing: '#f59e0b',
        statusNextSteps: '#94a3b8',
        // draft: "#5eead4",
        // pending: "#fde047",
        // calcel: "#d1d5db"
      },
      minHeight: {
        'custom': '580px',
      },
    },
    // colors:{
    //   pwht:'#fff',
    // },
  },
  variants: {
    extend: {
      display: ['print'],
      breakInside: ['print'],
    },
  },
  plugins: [
    function ({ addUtilities }) {
      // Thêm các lớp tùy chỉnh
      addUtilities({
        '.no-scrollbar': {
          /* Ẩn thanh cuộn nhưng giữ chức năng cuộn */
          '-ms-overflow-style': 'none',  /* IE and Edge */
          'scrollbar-width': 'none',     /* Firefox */
        },
        '.no-scrollbar::-webkit-scrollbar': {
          display: 'none',  /* Chrome, Safari, Opera */
        },
      })
    },
  ],

}
