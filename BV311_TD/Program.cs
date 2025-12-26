using BV311_TD.Database;
using BV311_TD.Services;
using BV311_TD.Services.HostedServices;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder
    .Services
    .AddControllersWithViews()
    .AddRazorOptions(options =>
    {
        options.ViewLocationFormats.Add("/PartialViews/{1}/{0}.cshtml");
        options.ViewLocationFormats.Add("/PartialViews/Shared/{0}.cshtml");
    });

builder.Services.AddSession(options =>
{
    options.IdleTimeout = TimeSpan.FromMinutes(30);
    options.Cookie.HttpOnly = true;
});

builder.Services.AddSingleton<IDatabase>(new DatabaseRoot());
builder.Services.AddSingleton(new CurrentUserService());
builder.Services.AddSingleton<IPasswordProviderService>(new PasswordProviderService());

//builder.Services.AddHostedService()
builder.Services.AddHttpContextAccessor();
builder.Services.AddScoped<SessionProviderService>();
builder.Services.AddScoped<AuthService>();
builder.Services.AddScoped<DataProviderService>();
//builder.Services.Add
//builder.Services.AddScoped<>();

builder.Services.AddHostedService<DatabasePopulationService>();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();

app.UseSession();
app.UseRouting();

app.UseAuthorization();

app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Auth}/{action=Index}/{id?}");

app.Run();