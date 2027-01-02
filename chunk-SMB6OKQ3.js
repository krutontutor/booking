import{h as l}from"./chunk-QZ6K2XMM.js";import{a as u}from"./chunk-YO7P6SFT.js";import{I as d,M as g,a as o,b as c,bc as m}from"./chunk-HXYFQIIZ.js";var b=class i{constructor(e){this.supabaseService=e;this.supabase=this.supabaseService.supabase}supabase;async getAvailableSchedules(){let e=this.supabaseService.getServerNow().toISOString(),s=await this.supabase.from("schedules").select(`
        *,
        subjects (id, title, image_url, description, grade_level, subject_category),
        classrooms (name, capacity, seat_layout),
        booked_seats (seat_number)
      `).gt("end_booking",e).order("start_booking",{ascending:!0});return s.data&&(s.data=s.data.map(r=>c(o({},r),{seat_counts:l((r.booked_seats||[]).map(n=>({seat_number:n.seat_number,status:"confirmed"})))}))),s}async getAllSchedules(){let[e,s]=await Promise.all([u((t,a)=>this.supabase.from("schedules").select(`
        *,
        subjects (id, title, image_url, description, grade_level, subject_category),
        classrooms (name, capacity, seat_layout),
        terms (name, academic_year)
      `).order("start_booking",{ascending:!1}).order("id",{ascending:!0}).range(t,a)),u((t,a)=>this.supabase.from("bookings").select("id, schedule_id, status, seat_number").order("created_at",{ascending:!0}).order("id",{ascending:!0}).range(t,a))]),r=e.error||s.error;if(r)return{data:null,error:r};let n=new Map;for(let t of s.data){let a=n.get(t.schedule_id);a?a.push(t):n.set(t.schedule_id,[t])}return{data:e.data.map(t=>{let a=n.get(t.id)||[];return c(o({},t),{bookings:a,seat_counts:l(a)})}),error:null}}async getScheduleById(e){return this.supabase.from("schedules").select(`
        *,
        subjects (title, description, image_url, grade_level, subject_category),
        classrooms (name, capacity, seat_layout)
      `).eq("id",e).single()}async createSchedule(e){return this.supabase.from("schedules").insert(e).select().single()}async updateSchedule(e,s){return this.supabase.from("schedules").update(s).eq("id",e).select().single()}async getGroupLink(e){return this.supabase.from("schedule_group_links").select("facebook_group_url").eq("schedule_id",e).maybeSingle()}async setGroupLink(e,s){let r=this.supabase.from("schedule_group_links");return s?r.upsert({schedule_id:e,facebook_group_url:s}):r.delete().eq("schedule_id",e)}async deleteSchedule(e){return this.supabase.from("schedules").delete().eq("id",e)}static \u0275fac=function(s){return new(s||i)(g(m))};static \u0275prov=d({token:i,factory:i.\u0275fac,providedIn:"root"})};export{b as a};
