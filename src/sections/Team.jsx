function Team() {
  return <section id="team" className="section team">
    <div className="heading">
      <h2>Team Members</h2>
      <p>Meet the people behind our work</p>
    </div>
    
    <div className="team-grid">
      <article className="person">
        <img src="/assets/img/team/team-1.jpg"></img>
        <h3>Walter White</h3>
        <small>Chief Executive Officer</small>
        <p>Dolorum tempora officiis odit laborum officiis et et accusamus.</p>
      </article>

      <article className="person">
        <img src="/assets/img/team/team-2.jpg"></img>
        <h3>Azealia Banks</h3>
        <small>Product Manager</small>
        <p>Dolorum tempora officiis odit laborum officiis et et accusamus.</p>
      </article>

      <article className="person">
        <img src="/assets/img/team/team-3.jpg"></img>
        <h3>Michael Jackson</h3>
        <small>CTO</small>
        <p>Dolorum tempora officiis odit laborum officiis et et accusamus.</p>
      </article>
    </div>
  </section>
}

export default Team
