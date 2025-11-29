
        // التنقل بين الصفحات
        document.addEventListener('DOMContentLoaded', function() {
            const navLinks = document.querySelectorAll('.nav-link');
            const pages = document.querySelectorAll('.page');
            
            navLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    // إزالة النشاط من جميع الروابط
                    navLinks.forEach(l => l.classList.remove('active'));
                    // إضافة النشاط للرابط المختار
                    this.classList.add('active');
                    
                    // إخفاء جميع الصفحات
                    pages.forEach(page => page.classList.remove('active'));
                    
                    // إظهار الصفحة المختارة
                    const pageId = this.getAttribute('data-page') + '-page';
                    document.getElementById(pageId).classList.add('active');
                });
            });

            // تهيئة الخريطة
            const map = L.map('map').setView([30.0444, 31.2357], 7);
            
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors'
            }).addTo(map);
            
            // إضافة علامات للمحطات
            const stations = [
                { lat: 30.0444, lng: 31.2357, name: "محطة النيل الرئيسية", status: "normal" },
                { lat: 31.4044, lng: 30.4167, name: "فرع رشيد", status: "warning" },
                { lat: 31.0414, lng: 31.3583, name: "فرع دمياط", status: "normal" },
                { lat: 30.5833, lng: 32.2667, name: "قناة الإسماعيلية", status: "critical" },
                { lat: 23.9667, lng: 32.8833, name: "بحيرة ناصر", status: "normal" }
            ];
            
            stations.forEach(station => {
                let color;
                if (station.status === 'normal') color = '#31a354';
                else if (station.status === 'warning') color = '#fdae6b';
                else color = '#e6555a';
                
                L.circleMarker([station.lat, station.lng], {
                    color: color,
                    fillColor: color,
                    fillOpacity: 0.7,
                    radius: 8
                }).addTo(map).bindPopup(`
                    <strong>${station.name}</strong><br>
                    الحالة: ${station.status === 'normal' ? 'طبيعي' : station.status === 'warning' ? 'تحذير' : 'حرج'}<br>
                    الإحداثيات: ${station.lat.toFixed(4)}° N, ${station.lng.toFixed(4)}° E
                `);
            });

            // إعداد الرسوم البيانية
            setupCharts();
        });

        function setupCharts() {
            // الرسم البياني الخطي لتطور جودة المياه
            const waterQualityCtx = document.getElementById('waterQualityChart').getContext('2d');
            new Chart(waterQualityCtx, {
                type: 'line',
                data: {
                    labels: ['الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت', 'الأحد'],
                    datasets: [
                        {
                            label: 'الأس الهيدروجيني',
                            data: [7.1, 7.3, 7.0, 7.2, 7.4, 7.1, 7.2],
                            borderColor: '#2c7fb8',
                            backgroundColor: 'rgba(44, 127, 184, 0.1)',
                            tension: 0.4,
                            fill: true
                        },
                        {
                            label: 'العكورة (NTU)',
                            data: [2.5, 2.8, 3.2, 2.1, 1.9, 2.3, 2.1],
                            borderColor: '#7fcdbb',
                            backgroundColor: 'rgba(127, 205, 187, 0.1)',
                            tension: 0.4,
                            fill: true
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'top',
                            rtl: true
                        }
                    }
                }
            });

            // الرسم البياني الدائري لحالات المحطات
            const stationsStatusCtx = document.getElementById('stationsStatusChart').getContext('2d');
            new Chart(stationsStatusCtx, {
                type: 'doughnut',
                data: {
                    labels: ['طبيعي', 'تحذير', 'حرج'],
                    datasets: [{
                        data: [12, 3, 1],
                        backgroundColor: ['#31a354', '#fdae6b', '#e6555a']
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            rtl: true
                        }
                    }
                }
            });

            // الرسم البياني للطاقة الشمسية
            const solarCtx = document.getElementById('solarProductionChart').getContext('2d');
            new Chart(solarCtx, {
                type: 'bar',
                data: {
                    labels: ['6 ص', '9 ص', '12 ظ', '3 م', '6 م', '9 م'],
                    datasets: [{
                        label: 'الإنتاج (كيلوواط)',
                        data: [0.8, 1.8, 2.4, 2.1, 1.2, 0.3],
                        backgroundColor: '#f9c74f'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'top',
                            rtl: true
                        }
                    }
                }
            });
        }
    