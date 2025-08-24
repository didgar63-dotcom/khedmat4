
export default function handler(req,res){
  res.status(200).json({
    bookings: [
      { city:'تهران', category:'یخچال', brand:'Samsung', description:'خنک نمی‌کند E15', estimate: 950000 },
      { city:'شیراز', category:'کولر گازی', brand:'LG', description:'نشتی گاز، صدا', estimate: 1200000 },
      { city:'اصفهان', category:'پکیج', brand:'بوتان', description:'آب گرم ناپایدار', estimate: 850000 }
    ]
  })
}
