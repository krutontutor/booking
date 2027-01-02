import{a as u,b as m,c as b}from"./chunk-YO7P6SFT.js";import{a as g}from"./chunk-BS4D4A6T.js";import{I as l,M as a,bc as d}from"./chunk-HXYFQIIZ.js";function S(r){return r==null?"-":`${r.toLocaleString("en-US")} \u0E1A\u0E32\u0E17`}function C(r){let e=r.booking_month_no??r.booking_no;if(!e)return"-";let t=new Date(r.created_at),n=t.getFullYear().toString().slice(-2),s=(t.getMonth()+1).toString().padStart(2,"0");return`#${n}${s}-${e.toString().padStart(4,"0")}`}function A(r){return(r||"").trim()==="ONLINE"}function w(r){let e=(r||"").trim();if(e==="ONLINE")return"\u{1F4BB} Zoom";let t=/^RESERVE-(\d+)$/.exec(e);return t?`\u{1F3EB} Onsite \xB7 \u0E2A\u0E33\u0E23\u0E2D\u0E07\u0E04\u0E34\u0E27\u0E17\u0E35\u0E48 ${t[1]}`:`\u{1F3EB} Onsite \xB7 \u0E17\u0E35\u0E48\u0E19\u0E31\u0E48\u0E07 ${e||"-"}`}function c(r){return r==="pending"||r==="confirmed"}function B(r){return c(r.status)&&r.schedules?.terms?.is_current===!0}function E(r){return r.schedules?.terms?.is_current===!1}function P(r){let e={physicalActiveCount:0,physicalPendingCount:0,physicalConfirmedCount:0,onlineActiveCount:0,reserveActiveCount:0,totalActiveCount:0};if(!r||!Array.isArray(r))return e;for(let t of r){if(!t||!c(t.status))continue;let n=(t.seat_number||"").trim();n&&(n==="ONLINE"?e.onlineActiveCount++:n.startsWith("RESERVE-")?e.reserveActiveCount++:(e.physicalActiveCount++,t.status==="pending"?e.physicalPendingCount++:t.status==="confirmed"&&e.physicalConfirmedCount++))}return e.totalActiveCount=e.physicalActiveCount+e.onlineActiveCount+e.reserveActiveCount,e}function x(r,e){if(!e||e<=0)return null;let t=new Set;if(r&&Array.isArray(r))for(let n of r){if(!n||!c(n.status))continue;let s=(n.seat_number||"").trim(),i=/^RESERVE-(\d+)$/.exec(s);if(i){let o=parseInt(i[1],10);!Number.isNaN(o)&&o>0&&t.add(o)}}for(let n=1;n<=e;n++)if(!t.has(n))return`RESERVE-${n}`;return null}var p=class r{constructor(e,t){this.supabaseService=e;this.authService=t;this.supabase=this.supabaseService.supabase}supabase;async getBookingsBySchedule(e){return u((t,n)=>this.supabase.from("bookings").select(`
                *,
                profiles (
                    display_name,
                    username,
                    phone,
                    student_id,
                    facebook_url
                )
            `).eq("schedule_id",e).neq("status","rejected").order("created_at",{ascending:!0}).order("id",{ascending:!0}).range(t,n))}async getBookedSeats(e){return this.supabase.from("booked_seats").select("seat_number").eq("schedule_id",e)}async getMyBookings(){let e=this.authService.currentUser();return e?this.supabase.from("bookings").select(`
        *,
        profiles (display_name, username, student_id),
        payment_slips (id, path, created_at),
        schedules (
          term_id,
          start_booking,
          end_booking,
          terms (is_current, name, academic_year, is_legacy, term_no),
          subjects (title, description, image_url, subject_category, grade_level),
          classrooms (name),
          schedule_group_links (facebook_group_url)
        )
      `).eq("user_id",e.id).order("created_at",{ascending:!1}):{data:[],error:"Not logged in"}}async getGroupJoins(e){return m(e,(t,n,s)=>this.supabase.from("booking_group_joins").select("booking_id").in("booking_id",t).order("booking_id").range(n,s))}async setGroupJoined(e,t){let n=this.supabase.from("booking_group_joins");return t?n.upsert({booking_id:e},{onConflict:"booking_id",ignoreDuplicates:!0}):n.delete().eq("booking_id",e)}async getBookingsByUser(e){return this.supabase.from("bookings").select(`
                *,
                schedules (
                    start_booking,
                    end_booking,
                    terms (is_current),
                    subjects (title, description, image_url),
                    classrooms (name)
                )
            `).eq("user_id",e).order("created_at",{ascending:!1})}async getAllBookings(e=null){let t=e?"schedules!inner":"schedules";return b(await u((n,s)=>{let i=this.supabase.from("bookings").select(`
                *,
                profiles (
                    display_name,
                    username,
                    phone,
                    student_id
                ),
                ${t} (
                    term_id,
                    start_booking,
                    end_booking,
                    subjects (title, description, image_url),
                    classrooms (name)
                )
            `);return(e?i.eq("schedules.term_id",e):i).order("created_at",{ascending:!0}).order("id",{ascending:!0}).range(n,s)}))}async countPendingByTerm(e){return this.supabase.from("bookings").select("id, schedules!inner(term_id)",{count:"exact",head:!0}).eq("status","pending").eq("schedules.term_id",e)}async getMyPrice(e){let{data:t,error:n}=await this.supabase.rpc("get_my_price",{p_schedule_id:e});return n?(console.error("Error loading price:",n),null):t?.[0]??null}async createBooking(e,t){let n=this.authService.currentUser();if(!n)throw new Error("\u0E01\u0E23\u0E38\u0E13\u0E32\u0E40\u0E02\u0E49\u0E32\u0E2A\u0E39\u0E48\u0E23\u0E30\u0E1A\u0E1A\u0E01\u0E48\u0E2D\u0E19\u0E17\u0E33\u0E01\u0E32\u0E23\u0E08\u0E2D\u0E07");let{data:s,error:i}=await this.supabase.from("schedules").select("start_booking, end_booking, subjects(title)").eq("id",e).single();if(i||!s)throw new Error("\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E15\u0E32\u0E23\u0E32\u0E07\u0E40\u0E23\u0E35\u0E22\u0E19");let o=this.supabaseService.getServerNow();if(s.start_booking&&o<new Date(s.start_booking)){let f=new Date(s.start_booking).toLocaleString("th-TH",{timeZone:"Asia/Bangkok",year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"});throw new Error(`\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E16\u0E36\u0E07\u0E40\u0E27\u0E25\u0E32\u0E40\u0E1B\u0E34\u0E14\u0E08\u0E2D\u0E07\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E27\u0E34\u0E0A\u0E32\u0E19\u0E35\u0E49 (\u0E40\u0E1B\u0E34\u0E14\u0E08\u0E2D\u0E07\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48 ${f} \u0E19.)`)}if(s.end_booking&&o>new Date(s.end_booking))throw new Error("\u0E2B\u0E21\u0E14\u0E40\u0E27\u0E25\u0E32\u0E01\u0E32\u0E23\u0E08\u0E2D\u0E07\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E27\u0E34\u0E0A\u0E32\u0E19\u0E35\u0E49\u0E41\u0E25\u0E49\u0E27");return this.supabase.from("bookings").insert({schedule_id:e,user_id:n.id,seat_number:t}).select().single()}async createBookingForUser(e,t,n){return this.supabase.from("bookings").insert({schedule_id:e,user_id:n,seat_number:t,status:"confirmed"}).select().single()}async cancelBooking(e){let{data:t,error:n}=await this.supabase.from("bookings").delete().eq("id",e).select();return n?{data:null,error:n}:!t||t.length===0?{data:null,error:new Error("\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E08\u0E2D\u0E07 \u0E2B\u0E23\u0E37\u0E2D\u0E04\u0E38\u0E13\u0E44\u0E21\u0E48\u0E21\u0E35\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C\u0E25\u0E1A\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E19\u0E35\u0E49 (0 rows affected)")}:{data:t[0],error:null}}async updateBookingStatus(e,t){let{data:n,error:s}=await this.supabase.from("bookings").update({status:t}).eq("id",e).select();return s?{data:null,error:s}:!n||n.length===0?{data:null,error:new Error("\u0E44\u0E21\u0E48\u0E2A\u0E32\u0E21\u0E32\u0E23\u0E16\u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15\u0E2A\u0E16\u0E32\u0E19\u0E30\u0E01\u0E32\u0E23\u0E08\u0E2D\u0E07\u0E44\u0E14\u0E49 \u0E2B\u0E23\u0E37\u0E2D\u0E44\u0E21\u0E48\u0E21\u0E35\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19\u0E01\u0E32\u0E23 (0 rows affected)")}:{data:n[0],error:null}}removeChannel(e){e&&this.supabase.removeChannel(e)}subscribeToSchedule(e,t){return this.supabase.channel(`public:bookings:schedule_id=eq.${e}`).on("postgres_changes",{event:"*",schema:"public",table:"bookings",filter:`schedule_id=eq.${e}`},n=>{t()}).on("postgres_changes",{event:"INSERT",schema:"public",table:"booked_seats",filter:`schedule_id=eq.${e}`},()=>{t()}).on("postgres_changes",{event:"DELETE",schema:"public",table:"booked_seats"},n=>{n.old?.schedule_id===e&&t()}).on("postgres_changes",{event:"*",schema:"public",table:"schedules",filter:`id=eq.${e}`},n=>{t()}).subscribe()}subscribeToMyBookings(e,t){return this.supabase.channel(`my-bookings-${e}`).on("postgres_changes",{event:"*",schema:"public",table:"bookings",filter:`user_id=eq.${e}`},()=>{t()}).subscribe()}subscribeToAllBookings(e){return this.supabase.channel("admin-all-bookings").on("postgres_changes",{event:"*",schema:"public",table:"bookings"},()=>{e()}).subscribe()}static \u0275fac=function(t){return new(t||r)(a(d),a(g))};static \u0275prov=l({token:r,factory:r.\u0275fac,providedIn:"root"})};export{S as a,C as b,A as c,w as d,c as e,B as f,E as g,P as h,x as i,p as j};
