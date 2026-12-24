//! Engraving field for the hero portrait.
//!
//! The JS side copies a `cols * rows` byte field into `base_ptr()`. Every byte is
//! `glyph_id | (tier << 4)` with glyph 0 meaning "empty cell". `render` writes the
//! same layout into `out_ptr()`, letting the pointer brighten nearby cells, turn the
//! closest ones orange (tier 4) and swap some marks for a `×` now and then.
//!
//! No_std, no allocator: two fixed buffers and a few f32 helpers.

#![no_std]

use core::panic::PanicInfo;
use core::slice;

const MAX_CELLS: usize = 12 * 1024; // 104 * 74 = 7696, with headroom

static mut BASE: [u8; MAX_CELLS] = [0; MAX_CELLS];
static mut OUT: [u8; MAX_CELLS] = [0; MAX_CELLS];

static mut COLS: usize = 0;
static mut ROWS: usize = 0;
static mut ASPECT_Y: f32 = 1.0; // cell height / cell width

#[panic_handler]
fn panic(_: &PanicInfo) -> ! {
    loop {}
}

#[no_mangle]
pub extern "C" fn base_ptr() -> *mut u8 {
    unsafe { core::ptr::addr_of_mut!(BASE) as *mut u8 }
}

#[no_mangle]
pub extern "C" fn out_ptr() -> *const u8 {
    unsafe { core::ptr::addr_of!(OUT) as *const u8 }
}

#[no_mangle]
pub extern "C" fn set_geom(cols: u32, rows: u32, aspect_y: f32) {
    unsafe {
        COLS = cols as usize;
        ROWS = rows as usize;
        ASPECT_Y = aspect_y;
    }
}

fn sqrt(x: f32) -> f32 {
    if x <= 0.0 {
        return 0.0;
    }
    let mut y = f32::from_bits((x.to_bits() >> 1) + 0x1fc0_0000);
    y = 0.5 * (y + x / y);
    y = 0.5 * (y + x / y);
    y = 0.5 * (y + x / y);
    y
}

fn floor(x: f32) -> f32 {
    let i = x as i32 as f32;
    if i > x { i - 1.0 } else { i }
}

/// Cheap sine, good enough for a shimmer (x in radians).
fn wave(x: f32) -> f32 {
    const TWO_PI: f32 = 6.283_185_5;
    let mut x = x - floor(x / TWO_PI) * TWO_PI;
    if x > 3.141_592_7 {
        x -= TWO_PI;
    }
    let x2 = x * x;
    x * (1.0 - x2 * (1.0 / 6.0 - x2 * (1.0 / 120.0)))
}

/// px, py in cell units; radius in cell-x units; t_ms wall clock for the shimmer.
/// Passing radius <= 0 or a far-away pointer yields the static base field.
#[no_mangle]
pub extern "C" fn render(px: f32, py: f32, radius: f32, t_ms: u32) {
    unsafe {
        let n = COLS * ROWS;
        if n == 0 || n > MAX_CELLS {
            return;
        }
        let cols = COLS;
        let aspect_y = ASPECT_Y;
        let r2 = radius * radius;
        let t = t_ms as f32 * 0.001;
        let base: &[u8] = slice::from_raw_parts(core::ptr::addr_of!(BASE) as *const u8, n);
        let out: &mut [u8] = slice::from_raw_parts_mut(core::ptr::addr_of_mut!(OUT) as *mut u8, n);

        for (idx, o) in out.iter_mut().enumerate() {
            let b = base[idx];
            if b == 0 {
                *o = 0;
                continue;
            }
            let mut g = b & 0x0f;
            let mut tier = (b >> 4) & 0x07;
            if radius > 0.0 {
                let cx = (idx % cols) as f32 + 0.5;
                let cy = (idx / cols) as f32 + 0.5;
                let dx = cx - px;
                let dy = (cy - py) * aspect_y;
                let d2 = dx * dx + dy * dy;
                if d2 < r2 {
                    let f = 1.0 - sqrt(d2) / radius;
                    if f > 0.18 && tier < 3 {
                        tier += 1;
                    }
                    if f > 0.70 {
                        tier = 4; // orange, closest marks only
                    }
                    let h = (idx as u32).wrapping_mul(2_654_435_761) >> 24;
                    let wv = wave(t * 5.0 + (h as f32) * 0.098);
                    if f > 0.45 && wv > 0.62 && g >= 5 {
                        g = 4; // swap a directional mark for a × while it sparkles
                    }
                }
            }
            *o = g | (tier << 4);
        }
    }
}
