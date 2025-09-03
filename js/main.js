(function ($) {
	"use strict";

	/*=========================
	PRELOADER JS
	===========================*/
	$(window).on('load', function (event) {
		$('.preloader').fadeOut();
	});

	/*=========================
	work-box-wrap
	===========================*/
	let workSetting = {
		slidesToScroll: 1,
		dots: true,
		arrows: false,
		prevArrow: '<button type="button" class="slick-prev"><img src="./img/icon/arrow-left.svg"></img></button>',
		nextArrow: '<button type="button" class="slick-next"><img src="./img/icon/arrow-right.svg"></img></button>',

		responsive: [
			{
				breakpoint: 99999,
				settings: 'unslick'
			},
			{
				breakpoint: 991,
				settings: {
					slidesToShow: 1,
				}
			}
		]

	}
	let workSetting2 = {
		slidesToScroll: 1,
		dots: true,
		arrows: false,
		prevArrow: '<button type="button" class="slick-prev"><img src="./img/icon/arrow-left.svg"></img></button>',
		nextArrow: '<button type="button" class="slick-next"><img src="./img/icon/arrow-right.svg"></img></button>',

		responsive: [
			{
				breakpoint: 99999,
				settings: 'unslick'
			},
			{
				breakpoint: 991,
				settings: {
					slidesToShow: 2,
				}
			},
			{
				breakpoint: 767,
				settings: {
					slidesToShow: 1,
				}
			}
		]

	}

	$('.work-box-wrap, .work-duew-slider').slick(workSetting);
	$('.work-box-wrap-2').slick(workSetting2);
	
	// skrollr activation
	var skrollrSetting = {
		forceHeight: false,
		smoothScrollingDuration: 500,
	}
	var s = skrollr.init(skrollrSetting);
	function doubleAction() {
		if (window.matchMedia("(max-width: 991px)").matches) {
			s.destroy();
		}else{
			s = skrollr.init(skrollrSetting)
		}

		if (window.matchMedia("(max-width: 991px)").matches) {
			$('.work-box-wrap, .work-duew-slider').not('.slick-initialized').slick(workSetting);			
			$('.work-box-wrap-2').not('.slick-initialized').slick(workSetting2);
		}
	}

	window.addEventListener('load', ()=>{ doubleAction()})
	window.addEventListener('resize', ()=>{ doubleAction()})

	/*=========================
	FEATURE SLIDER JS
	===========================*/
	$('.feature-slider').slick({
		autoplay: false,
		autoplaySpeed: 3000,
		dots: false,
		arrows: false,
		prevArrow: '<button type="button" class="slick-prev"><img src="./img/icon/arrow-left.svg"></img></button>',
		nextArrow: '<button type="button" class="slick-next"><img src="./img/icon/arrow-right.svg"></img></button>',
	});

	/*=========================
	tesimony-slider
	===========================*/
	$('.tesimony-slider').slick({
		slidesToShow: 1,
		slidesToScroll: 1,
		dots: false,
		arrows: true,
		prevArrow: '<button type="button" class="slick-prev"><img src="./img/icon/arrow-left.svg"></img></button>',
		nextArrow: '<button type="button" class="slick-next"><img src="./img/icon/arrow-right.svg"></img></button>',
	});

	// sidebar menu clicking event


	// if has child
	const listItem = document.querySelectorAll('.sidebar-menu ul li')
	listItem.forEach(item => {
		if (item.contains(item.querySelector('ul'))) {
			item.classList.add('has-child');
			let btn = document.createElement('BUTTON');
			item.appendChild(btn);
		}
	});

	const sidebarMenuLink = document.querySelectorAll(
		".sidebar-menu ul li.has-child > button"
	);
	const resBar = document.querySelectorAll(
		".humberger-bar, .sidebar-slide-overlay"
	);
	const resBarLink = document.querySelectorAll(
		".sidebar-menu ul li:not(.has-child)"
	);

	sidebarMenuLink.forEach((link) => {
		link.addEventListener("click", () => {
			let submenu = document.querySelector(".submenu");
			link.classList.toggle("active");
			submenu.classList.toggle("active");
			if (submenu.style.maxHeight) {
				submenu.style.maxHeight = null;
			} else {
				submenu.style.maxHeight = submenu.scrollHeight + 10 + "px";
			}
		});
	});
	resBar.forEach((btn) => {
		btn.addEventListener("click", () => {
			sidebarMenuAction();
		});
	});
	resBarLink.forEach((link) => {
		link.addEventListener("click", () => {
			sidebarMenuAction();
		});
	});
	function sidebarMenuAction() {
		for (let i = 0; i < resBar.length; i++) {
			resBar[i].classList.toggle("active");
		}
		document.querySelector(".sidebar-slide").classList.toggle("active");
	}
	

	// sticky
	var wind = $(window);
	var sticky = $('.header-area');
	var holder = $('.header-holder')	
	
	holder.css('height', sticky.height())
	wind.on('resize', function () {
		holder.css('height', sticky.height())
	});
	wind.on('scroll', function () {
		var scroll = wind.scrollTop();
		if (scroll < 150) {
			sticky.removeClass('sticky');
		} else {
			sticky.addClass('sticky');
		}
	});


	
   // niceSelect
   $("select").niceSelect();

	
})(jQuery);